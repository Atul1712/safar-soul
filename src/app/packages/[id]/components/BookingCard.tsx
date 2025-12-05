"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

interface BookingCardProps {
    price: string
    duration: string
    destination: string
    onBookNow: () => void
    onCustomize: () => void
}

export default function BookingCard({
    price,
    duration,
    destination,
    onBookNow,
    onCustomize
}: BookingCardProps) {
    return (
        <div className="lg:sticky lg:top-24">
            <Card className="border border-gray-200 shadow-xl rounded-xl overflow-hidden">
                <CardContent className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                    {/* Price */}
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-foreground">{price}</span>
                        <span className="text-muted-foreground">/ person</span>
                    </div>

                    {/* Package Info */}
                    <div className="space-y-3 py-4 border-y border-gray-200">
                        <div className="flex justify-between items-center gap-2">
                            <span className="text-muted-foreground flex-shrink-0">Duration</span>
                            <span className="font-medium text-foreground text-right break-words">
                                {duration}
                            </span>
                        </div>
                        <div className="flex justify-between items-center gap-2">
                            <span className="text-muted-foreground flex-shrink-0">Destination</span>
                            <span className="font-medium text-foreground text-right break-words">
                                {destination}
                            </span>
                        </div>
                        <div className="flex justify-between items-center gap-2">
                            <span className="text-muted-foreground flex-shrink-0">Group size</span>
                            <span className="font-medium text-foreground text-right">2-15 people</span>
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="space-y-3">
                        <Button
                            onClick={onBookNow}
                            className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white h-12 text-base font-semibold"
                        >
                            Book Now On WhatsApp
                        </Button>
                        <Button
                            onClick={onCustomize}
                            variant="outline"
                            className="w-full h-12 text-base font-semibold border-2"
                        >
                            Customize Package
                        </Button>
                    </div>

                    {/* Trust Signals */}
                    <div className="pt-4 space-y-3 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <CheckCircle2 className="h-5 w-5 text-primary" />
                            <span>Free cancellation</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <CheckCircle2 className="h-5 w-5 text-primary" />
                            <span>Instant confirmation</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <CheckCircle2 className="h-5 w-5 text-primary" />
                            <span>24/7 customer support</span>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="pt-4 border-t border-border">
                        <p className="text-center text-sm text-muted-foreground">
                            Questions? Contact us on WhatsApp
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
