import { useState } from "react";
import { ShoppingBag, Search, Star, Phone, MapPin, Plus } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EmptyState } from "@/components/empty-state";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ProductForm } from "@/components/marketplace/ProductForm";

interface Product {
  id: string;
  product_name: string;
  shg_name: string;
  shg_id: string | null;
  description: string | null;
  category: string;
  zone: string;
  ward: string;
  price: number;
  weight: string | null;
  unit: string | null;
  features: string[] | null;
  region_specialty: string | null;
  gi_tag: boolean;
  gi_tag_details: string | null;
  certifications: string[] | null;
  image_url_1: string | null;
  image_url_2: string | null;
  image_url_3: string | null;
  contact_person: string | null;
  contact_number: string;
  email: string | null;
  available_stock: number;
  minimum_order_quantity: number;
  is_active: boolean;
  rating: number;
  total_orders: number;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export default function MarketplacePage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products", search, categoryFilter],
    queryFn: async () => {
      let query = supabase
        .from("products")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (search) {
        query = query.or(
          `product_name.ilike.%${search}%,shg_name.ilike.%${search}%,description.ilike.%${search}%`
        );
      }

      if (categoryFilter !== "ALL") {
        query = query.eq("category", categoryFilter);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as Product[];
    },
  });

  const handleProductAdded = () => {
    setIsAddProductOpen(false);
    queryClient.invalidateQueries({ queryKey: ["products"] });
    toast({
      title: "Product added successfully",
    });
  };

  return (
        <div className="min-h-screen bg-background">
          <Header />
          <div className="flex">
            <Sidebar />
      <main className="flex-1 md:ml-64">
        <div className="container py-8">
          {/* Hero Section */}
          <div className="rounded-xl gradient-hero p-8 text-white shadow-primary mb-6">
            <div className="flex items-center gap-3">
              <ShoppingBag className="h-10 w-10" />
              <div>
                <h1 className="text-3xl font-bold md:text-4xl" data-testid="text-marketplace-title">
                  SHGMade Marketplace
                </h1>
                <p className="text-white/90 text-lg mt-1">
                  Discover and connect with SHG-made products and services
                </p>
              </div>
            </div>
          </div>

    <div className="space-y-6">
      <div className="flex items-center justify-end">
        <Button onClick={() => setIsAddProductOpen(true)} className="bg-accent hover:bg-accent/90">
          <Plus className="mr-2 h-4 w-4" />
          Add Product
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="border-secondary/20 shadow-md">
        <CardHeader className="bg-gradient-to-br from-secondary/5 to-primary/5">
          <CardTitle className="text-base text-secondary">Browse Products</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 flex-wrap">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search products or SHGs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9"
                  data-testid="input-search-products"
                />
              </div>
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[200px]" data-testid="select-category">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="bg-background z-50">
                <SelectItem value="ALL">All Categories</SelectItem>
                <SelectItem value="Handicrafts">Handicrafts</SelectItem>
                <SelectItem value="Food Products">Food Products</SelectItem>
                <SelectItem value="Textiles">Textiles</SelectItem>
                <SelectItem value="Services">Services</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      {isLoading ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">Loading products...</p>
          </CardContent>
        </Card>
      ) : products.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <EmptyState
              icon={ShoppingBag}
              title="No Products Found"
              description="No products match your search criteria. Try different filters or check back later for new listings."
              testId="empty-products"
            />
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card key={product.id} className="hover-elevate" data-testid={`card-product-${product.id}`}>
              {product.image_url_1 && (
                <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                  <img
                    src={product.image_url_1}
                    alt={product.product_name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <CardTitle className="text-base mb-1">{product.product_name}</CardTitle>
                    <CardDescription className="text-sm">
                      by {product.shg_name}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950 px-2 py-1 rounded">
                    <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                    <span className="text-sm font-semibold">{product.rating}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                {product.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {product.description}
                  </p>
                )}

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{product.ward}, {product.zone}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">{product.category}</Badge>
                  {product.gi_tag && (
                    <Badge variant="secondary" className="text-xs bg-green-100 dark:bg-green-950">
                      GI Tag
                    </Badge>
                  )}
                  {product.certifications?.slice(0, 2).map((cert, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {cert}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-baseline justify-between pt-2">
                  <p className="text-2xl font-bold font-mono text-primary">
                    ₹{product.price}
                  </p>
                  {product.weight && (
                    <span className="text-sm text-muted-foreground">
                      {product.weight}
                    </span>
                  )}
                </div>
              </CardContent>

              <CardFooter className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1" 
                  data-testid={`button-contact-${product.id}`}
                  onClick={() => window.open(`tel:${product.contact_number}`)}
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Contact
                </Button>
                <Button size="sm" className="flex-1" data-testid={`button-details-${product.id}`}>
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Add Product Dialog */}
      <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
          </DialogHeader>
          <ProductForm onSuccess={handleProductAdded} />
        </DialogContent>
      </Dialog>
    </div>
      </div>
    </main>
    </div>
    </div>
  );
}
