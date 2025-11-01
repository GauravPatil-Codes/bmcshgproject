import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Upload, X, Loader2, Link as LinkIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const resourceSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  category: z.string().min(1, "Category is required"),
  resource_type: z.string().min(1, "Resource type is required"),
  video_url: z.string().url().optional().or(z.literal("")),
  external_link: z.string().url().optional().or(z.literal("")),
  duration: z.string().optional(),
  is_featured: z.boolean().default(false),
});

type ResourceFormData = z.infer<typeof resourceSchema>;

interface ResourceFormProps {
  onSuccess: () => void;
}

export function ResourceForm({ onSuccess }: ResourceFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadType, setUploadType] = useState<"file" | "video" | "link">("file");
  const [file, setFile] = useState<File | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ResourceFormData>({
    resolver: zodResolver(resourceSchema),
    defaultValues: {
      is_featured: false,
    },
  });

  const isFeatured = watch("is_featured");

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Maximum file size is 10MB",
          variant: "destructive",
        });
        return;
      }
      setFile(selectedFile);
    }
  };

  const addTag = () => {
    if (currentTag.trim() && !tags.includes(currentTag.trim())) {
      setTags([...tags, currentTag.trim()]);
      setCurrentTag("");
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const uploadFile = async () => {
    if (!file) return null;

    const fileExt = file.name.split(".").pop();
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("library-documents")
      .upload(filePath, file);

    if (uploadError) {
      throw uploadError;
    }

    // Use signed URL for authenticated access (1 hour expiry)
    const { data, error: signedUrlError } = await supabase.storage
      .from("library-documents")
      .createSignedUrl(filePath, 3600);

    if (signedUrlError || !data) {
      throw signedUrlError || new Error("Failed to create signed URL");
    }

    return data.signedUrl;
  };

  const getFileSize = () => {
    if (!file) return null;
    const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
    return `${sizeInMB} MB`;
  };

  const onSubmit = async (data: ResourceFormData) => {
    setIsSubmitting(true);
    try {
      let fileUrl = null;

      if (uploadType === "file" && file) {
        fileUrl = await uploadFile();
      }

      const { error } = await supabase.from("library_resources").insert({
        title: data.title,
        description: data.description,
        category: data.category,
        resource_type: data.resource_type,
        file_url: fileUrl,
        video_url: uploadType === "video" ? data.video_url : null,
        external_link: uploadType === "link" ? data.external_link : null,
        file_size: getFileSize(),
        duration: data.duration,
        tags: tags.length > 0 ? tags : null,
        is_featured: data.is_featured,
      });

      if (error) throw error;

      toast({
        title: "Resource added successfully",
      });
      onSuccess();
    } catch (error: any) {
      toast({
        title: "Error adding resource",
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
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                {...register("title")}
                placeholder="Enter resource title"
              />
              {errors.title && (
                <p className="text-sm text-destructive mt-1">{errors.title.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                {...register("description")}
                placeholder="Detailed description of the resource"
                rows={4}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="category">Category *</Label>
                <Select onValueChange={(value) => setValue("category", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Training">Training</SelectItem>
                    <SelectItem value="Legal">Legal</SelectItem>
                    <SelectItem value="Templates">Templates</SelectItem>
                    <SelectItem value="Best Practices">Best Practices</SelectItem>
                    <SelectItem value="Guidelines">Guidelines</SelectItem>
                    <SelectItem value="Case Studies">Case Studies</SelectItem>
                  </SelectContent>
                </Select>
                {errors.category && (
                  <p className="text-sm text-destructive mt-1">{errors.category.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="resource_type">Resource Type *</Label>
                <Select onValueChange={(value) => setValue("resource_type", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PDF">PDF</SelectItem>
                    <SelectItem value="Video">Video</SelectItem>
                    <SelectItem value="Excel">Excel/Spreadsheet</SelectItem>
                    <SelectItem value="Word">Word Document</SelectItem>
                    <SelectItem value="PowerPoint">PowerPoint</SelectItem>
                    <SelectItem value="Link">External Link</SelectItem>
                  </SelectContent>
                </Select>
                {errors.resource_type && (
                  <p className="text-sm text-destructive mt-1">{errors.resource_type.message}</p>
                )}
              </div>
            </div>

            <div>
              <Label>Tags</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={currentTag}
                  onChange={(e) => setCurrentTag(e.target.value)}
                  placeholder="Add tag"
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                />
                <Button type="button" onClick={addTag} variant="outline">
                  Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="gap-1">
                    {tag}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => removeTag(tag)}
                    />
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="is_featured"
                checked={isFeatured}
                onCheckedChange={(checked) => setValue("is_featured", checked as boolean)}
              />
              <Label htmlFor="is_featured" className="cursor-pointer">
                Feature this resource
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upload Options */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <h3 className="font-semibold text-lg">Content</h3>
          
          <Tabs value={uploadType} onValueChange={(value) => setUploadType(value as any)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="file">Upload File</TabsTrigger>
              <TabsTrigger value="video">Video Link</TabsTrigger>
              <TabsTrigger value="link">External Link</TabsTrigger>
            </TabsList>

            <TabsContent value="file" className="space-y-4">
              <div>
                <Label htmlFor="file" className="cursor-pointer">
                  <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      PDF, DOC, XLS, PPT up to 10MB
                    </p>
                    {file && (
                      <p className="text-sm font-medium mt-2 text-primary">
                        Selected: {file.name}
                      </p>
                    )}
                  </div>
                  <Input
                    id="file"
                    type="file"
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </Label>
              </div>
            </TabsContent>

            <TabsContent value="video" className="space-y-4">
              <div>
                <Label htmlFor="video_url">Video URL (YouTube, Vimeo, etc.)</Label>
                <div className="flex gap-2">
                  <LinkIcon className="h-5 w-5 text-muted-foreground mt-2" />
                  <Input
                    id="video_url"
                    {...register("video_url")}
                    placeholder="https://youtube.com/watch?v=..."
                  />
                </div>
                {errors.video_url && (
                  <p className="text-sm text-destructive mt-1">{errors.video_url.message}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="duration">Duration (optional)</Label>
                <Input
                  id="duration"
                  {...register("duration")}
                  placeholder="e.g., 2h 15m"
                />
              </div>
            </TabsContent>

            <TabsContent value="link" className="space-y-4">
              <div>
                <Label htmlFor="external_link">External Link</Label>
                <div className="flex gap-2">
                  <LinkIcon className="h-5 w-5 text-muted-foreground mt-2" />
                  <Input
                    id="external_link"
                    {...register("external_link")}
                    placeholder="https://example.com/resource"
                  />
                </div>
                {errors.external_link && (
                  <p className="text-sm text-destructive mt-1">{errors.external_link.message}</p>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Add Resource
        </Button>
      </div>
    </form>
  );
}
