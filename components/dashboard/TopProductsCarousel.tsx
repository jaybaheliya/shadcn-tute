"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/components/ui/carousel";
import { TOP_PRODUCTS } from "@/lib/dashboard-data";
import styles from "./TopProductsCarousel.module.scss";

function HeaderControls() {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } = useCarousel();

  return (
    <div className="flex items-center gap-1.5">
      <Button
        variant="outline"
        size="icon-sm"
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        aria-label="Previous products"
      >
        <ChevronLeft />
      </Button>
      <Button
        variant="outline"
        size="icon-sm"
        onClick={scrollNext}
        disabled={!canScrollNext}
        aria-label="Next products"
      >
        <ChevronRight />
      </Button>
    </div>
  );
}

export function TopProductsCarousel() {
  return (
    <Carousel opts={{ align: "start" }} className="w-full">
      <Card size="sm">
        <CardHeader>
          <CardTitle>Top SKUs</CardTitle>
          <CardDescription>
            Best-selling items and warehouse stock
          </CardDescription>
          <CardAction>
            <HeaderControls />
          </CardAction>
        </CardHeader>

        <CardContent>
          <CarouselContent className="-ml-3">
            {TOP_PRODUCTS.map((product) => (
              <CarouselItem
                key={product.sku}
                className="pl-3 sm:basis-1/2 lg:basis-1/3"
              >
                <div className={styles.tile}>
                  <div className="space-y-2">
                    <div className={styles.tileTop}>
                      <span className={styles.sku}>{product.sku}</span>
                      <Badge
                        variant={product.lowStock ? "destructive" : "secondary"}
                      >
                        {product.lowStock
                          ? `${product.stock} left`
                          : `${product.stock} in stock`}
                      </Badge>
                    </div>
                    <div>
                      <p className={styles.name}>{product.name}</p>
                      <p className={styles.category}>{product.category}</p>
                    </div>
                  </div>

                  <div className={styles.tileBottom}>
                    <span className={styles.price}>
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                    <span className={styles.sold}>
                      {product.sold10d} sold · 10d
                    </span>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </CardContent>
      </Card>
    </Carousel>
  );
}
