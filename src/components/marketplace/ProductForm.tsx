import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Upload, X, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const productSchema = z.object({
  product_name: z.string().min(1, "Product name is required"),
  shg_id: z.string().optional(),
  shg_name: z.string().min(1, "SHG name is required"),
  description: z.string().optional(),
  category: z.string().min(1, "Category is required"),
  zone: z.string().min(1, "Zone is required"),
  ward: z.string().min(1, "Ward is required"),
  price: z.string().min(1, "Price is required"),
  weight: z.string().optional(),
  unit: z.string().optional(),
  region_specialty: z.string().optional(),
  gi_tag: z.boolean().default(false),
  gi_tag_details: z.string().optional(),
  contact_person: z.string().optional(),
  contact_number: z.string().min(10, "Contact number is required"),
  email: z.string().email().optional().or(z.literal("")),
  available_stock: z.string().optional(),
  minimum_order_quantity: z.string().optional(),
});

type ProductFormData = z.infer<typeof productSchema>;

interface ProductFormProps {
  onSuccess: () => void;
}

export function ProductForm({ onSuccess }: ProductFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [features, setFeatures] = useState<string[]>([]);
  const [currentFeature, setCurrentFeature] = useState("");
  const [certifications, setCertifications] = useState<string[]>([]);
  const [currentCertification, setCurrentCertification] = useState("");

  const { data: shgs } = useQuery({
    queryKey: ["shgs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("shgs")
        .select("id, shg_name, zone, ward")
        .order("shg_name");
      if (error) throw error;
      return data;
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      gi_tag: false,
    },
  });

  const selectedSHG = watch("shg_id");
  const giTag = watch("gi_tag");

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (images.length + files.length > 3) {
      toast({
        title: "Maximum 3 images allowed",
        variant: "destructive",
      });
      return;
    }

    setImages([...images, ...files]);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
    setImagePreviews(imagePreviews.filter((_, i) => i !== index));
  };

  const addFeature = () => {
    if (currentFeature.trim() && !features.includes(currentFeature.trim())) {
      setFeatures([...features, currentFeature.trim()]);
      setCurrentFeature("");
    }
  };

  const removeFeature = (feature: string) => {
    setFeatures(features.filter((f) => f !== feature));
  };

  const addCertification = () => {
    if (currentCertification.trim() && !certifications.includes(currentCertification.trim())) {
      setCertifications([...certifications, currentCertification.trim()]);
      setCurrentCertification("");
    }
  };

  const removeCertification = (cert: string) => {
    setCertifications(certifications.filter((c) => c !== cert));
  };

  const uploadImages = async () => {
    const imageUrls: string[] = [];
    
    for (let i = 0; i < images.length; i++) {
      const file = images[i];
      const fileExt = file.name.split(".").pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      // Use signed URL for authenticated access (2 hour expiry)
      const { data, error: signedUrlError } = await supabase.storage
        .from("product-images")
        .createSignedUrl(filePath, 7200);

      if (signedUrlError || !data) {
        throw signedUrlError || new Error("Failed to create signed URL");
      }

      imageUrls.push(data.signedUrl);
    }

    return imageUrls;
  };

  const onSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    try {
      const imageUrls = await uploadImages();

      const { error } = await supabase.from("products").insert({
        product_name: data.product_name,
        shg_id: data.shg_id || null,
        shg_name: data.shg_name,
        description: data.description,
        category: data.category,
        zone: data.zone,
        ward: data.ward,
        price: parseFloat(data.price),
        weight: data.weight,
        unit: data.unit,
        features: features.length > 0 ? features : null,
        region_specialty: data.region_specialty,
        gi_tag: data.gi_tag,
        gi_tag_details: data.gi_tag_details,
        certifications: certifications.length > 0 ? certifications : null,
        image_url_1: imageUrls[0] || null,
        image_url_2: imageUrls[1] || null,
        image_url_3: imageUrls[2] || null,
        contact_person: data.contact_person,
        contact_number: data.contact_number,
        email: data.email || null,
        available_stock: data.available_stock ? parseInt(data.available_stock) : 0,
        minimum_order_quantity: data.minimum_order_quantity ? parseInt(data.minimum_order_quantity) : 1,
      });

      if (error) throw error;

      toast({
        title: "Product added successfully",
      });
      onSuccess();
    } catch (error: any) {
      toast({
        title: "Error adding product",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Basic Information */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <h3 className="font-semibold text-lg">Basic Information</h3>
          
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="product_name">Product Name *</Label>
              <Input
                id="product_name"
                {...register("product_name")}
                placeholder="Enter product name"
              />
              {errors.product_name && (
                <p className="text-sm text-destructive mt-1">{errors.product_name.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="shg_id">Select SHG</Label>
              <Select
                value={selectedSHG}
                onValueChange={(value) => {
                  setValue("shg_id", value);
                  const shg = shgs?.find((s) => s.id === value);
                  if (shg) {
                    setValue("shg_name", shg.shg_name);
                    setValue("zone", shg.zone);
                    setValue("ward", shg.ward);
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select SHG" />
                </SelectTrigger>
                <SelectContent>
                  {shgs?.map((shg) => (
                    <SelectItem key={shg.id} value={shg.id}>
                      {shg.shg_name} - {shg.zone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="shg_name">SHG Name *</Label>
              <Input
                id="shg_name"
                {...register("shg_name")}
                placeholder="Enter SHG name"
              />
              {errors.shg_name && (
                <p className="text-sm text-destructive mt-1">{errors.shg_name.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="category">Category *</Label>
              <Select onValueChange={(value) => setValue("category", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Handicrafts">Handicrafts</SelectItem>
                  <SelectItem value="Food Products">Food Products</SelectItem>
                  <SelectItem value="Textiles">Textiles</SelectItem>
                  <SelectItem value="Services">Services</SelectItem>
                  <SelectItem value="Organic Products">Organic Products</SelectItem>
                  <SelectItem value="Home Decor">Home Decor</SelectItem>
                  <SelectItem value="Beauty & Personal Care">Beauty & Personal Care</SelectItem>
                </SelectContent>
              </Select>
              {errors.category && (
                <p className="text-sm text-destructive mt-1">{errors.category.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="zone">Zone *</Label>
              <Input id="zone" {...register("zone")} placeholder="Enter zone" />
              {errors.zone && (
                <p className="text-sm text-destructive mt-1">{errors.zone.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="ward">Ward *</Label>
              <Input id="ward" {...register("ward")} placeholder="Enter ward" />
              {errors.ward && (
                <p className="text-sm text-destructive mt-1">{errors.ward.message}</p>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              {...register("description")}
              placeholder="Detailed product description"
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      {/* Pricing & Stock */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <h3 className="font-semibold text-lg">Pricing & Stock</h3>
          
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <Label htmlFor="price">Price (₹) *</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                {...register("price")}
                placeholder="0.00"
              />
              {errors.price && (
                <p className="text-sm text-destructive mt-1">{errors.price.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="weight">Weight/Quantity</Label>
              <Input id="weight" {...register("weight")} placeholder="e.g., 500g, 1L" />
            </div>

            <div>
              <Label htmlFor="unit">Unit</Label>
              <Select onValueChange={(value) => setValue("unit", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kg">Kilogram (kg)</SelectItem>
                  <SelectItem value="g">Gram (g)</SelectItem>
                  <SelectItem value="L">Liter (L)</SelectItem>
                  <SelectItem value="ml">Milliliter (ml)</SelectItem>
                  <SelectItem value="piece">Piece</SelectItem>
                  <SelectItem value="set">Set</SelectItem>
                  <SelectItem value="dozen">Dozen</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="available_stock">Available Stock</Label>
              <Input
                id="available_stock"
                type="number"
                {...register("available_stock")}
                placeholder="0"
              />
            </div>

            <div>
              <Label htmlFor="minimum_order_quantity">Minimum Order Quantity</Label>
              <Input
                id="minimum_order_quantity"
                type="number"
                {...register("minimum_order_quantity")}
                placeholder="1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Specialty & Certifications */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <h3 className="font-semibold text-lg">Specialty & Certifications</h3>
          
          <div>
            <Label htmlFor="region_specialty">Region Specialty</Label>
            <Input
              id="region_specialty"
              {...register("region_specialty")}
              placeholder="e.g., Konkan Region Specialty"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="gi_tag"
              checked={giTag}
              onCheckedChange={(checked) => setValue("gi_tag", checked as boolean)}
            />
            <Label htmlFor="gi_tag" className="cursor-pointer">
              GI Tag (Geographical Indication)
            </Label>
          </div>

          {giTag && (
            <div>
              <Label htmlFor="gi_tag_details">GI Tag Details</Label>
              <Textarea
                id="gi_tag_details"
                {...register("gi_tag_details")}
                placeholder="Enter GI tag details"
                rows={3}
              />
            </div>
          )}

          <div>
            <Label>Certifications</Label>
            <div className="flex gap-2 mb-2">
              <Input
                value={currentCertification}
                onChange={(e) => setCurrentCertification(e.target.value)}
                placeholder="Add certification"
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addCertification())}
              />
              <Button type="button" onClick={addCertification} variant="outline">
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {certifications.map((cert) => (
                <Badge key={cert} variant="secondary" className="gap-1">
                  {cert}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeCertification(cert)}
                  />
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <Label>Features</Label>
            <div className="flex gap-2 mb-2">
              <Input
                value={currentFeature}
                onChange={(e) => setCurrentFeature(e.target.value)}
                placeholder="Add feature"
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())}
              />
              <Button type="button" onClick={addFeature} variant="outline">
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {features.map((feature) => (
                <Badge key={feature} variant="secondary" className="gap-1">
                  {feature}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeFeature(feature)}
                  />
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <h3 className="font-semibold text-lg">Contact Information</h3>
          
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="contact_person">Contact Person</Label>
              <Input
                id="contact_person"
                {...register("contact_person")}
                placeholder="Enter contact person name"
              />
            </div>

            <div>
              <Label htmlFor="contact_number">Contact Number *</Label>
              <Input
                id="contact_number"
                {...register("contact_number")}
                placeholder="+91 98765 43210"
              />
              {errors.contact_number && (
                <p className="text-sm text-destructive mt-1">{errors.contact_number.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                {...register("email")}
                placeholder="email@example.com"
              />
              {errors.email && (
                <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Product Images */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <h3 className="font-semibold text-lg">Product Images (Max 3)</h3>
          
          <div>
            <Label htmlFor="images" className="cursor-pointer">
              <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  PNG, JPG, WEBP up to 5MB each
                </p>
              </div>
              <Input
                id="images"
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageSelect}
                className="hidden"
              />
            </Label>
          </div>

          {imagePreviews.length > 0 && (
            <div className="grid grid-cols-3 gap-4">
              {imagePreviews.map((preview, index) => (
                <div key={index} className="relative group">
                  <img
                    src={preview}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Add Product
        </Button>
      </div>
    </form>
  );
}
