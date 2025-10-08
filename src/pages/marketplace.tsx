import { useState } from "react";
import { ShoppingBag, Search, Star, Phone, MapPin } from "lucide-react";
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

interface Product {
  id: string;
  name: string;
  shgName: string;
  ward: string;
  category: string;
  price: number;
  certifications: string[];
  rating: number;
  contact: string;
}

export default function MarketplacePage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  // Sample data
  const products: Product[] = [
    {
      id: "1",
      name: "Handmade Paper Products",
      shgName: "Navjeevan SHG",
      ward: "Ward 5",
      category: "Handicrafts",
      price: 250,
      certifications: ["Eco-Friendly", "Handmade"],
      rating: 4.5,
      contact: "+91 98765 43210",
    },
    {
      id: "2",
      name: "Organic Spice Mix",
      shgName: "Mahila Mandal SHG",
      ward: "Ward 12",
      category: "Food Products",
      price: 180,
      certifications: ["FSSAI", "Organic"],
      rating: 4.8,
      contact: "+91 98765 43211",
    },
    {
      id: "3",
      name: "Eco-Friendly Bags",
      shgName: "Swavalambhi SHG",
      ward: "Ward 8",
      category: "Handicrafts",
      price: 120,
      certifications: ["Eco-Friendly"],
      rating: 4.3,
      contact: "+91 98765 43212",
    },
  ];

  return (
        <div className="min-h-screen bg-background">
          <Header />
          <div className="flex">
            <Sidebar />
            <main className="flex-1 md:ml-64">
              <div className="container py-8">
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight" data-testid="text-marketplace-title">
          SHGMade Marketplace
        </h1>
        <p className="text-muted-foreground mt-1">
          Discover and connect with SHG-made products and services
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Browse Products</CardTitle>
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
              <SelectContent>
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
      {products.length === 0 ? (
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
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <CardTitle className="text-base mb-1">{product.name}</CardTitle>
                    <CardDescription className="text-sm">
                      by {product.shgName}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded">
                    <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                    <span className="text-sm font-semibold">{product.rating}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{product.ward}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">{product.category}</Badge>
                  {product.certifications.map((cert, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {cert}
                    </Badge>
                  ))}
                </div>

                <div className="pt-2">
                  <p className="text-2xl font-bold font-mono text-primary">
                    ₹{product.price}
                  </p>
                </div>
              </CardContent>

              <CardFooter className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" data-testid={`button-contact-${product.id}`}>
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
    </div>
      </div>
    </main>
    </div>
    </div>
  );
}
