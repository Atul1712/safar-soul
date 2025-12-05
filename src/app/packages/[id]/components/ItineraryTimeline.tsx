"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Car, X, ChevronRight } from "lucide-react"

interface ItineraryDay {
    day: number
    title: string
    activities: string[]
}

interface ItineraryTimelineProps {
    itinerary: ItineraryDay[]
}

export default function ItineraryTimeline({ itinerary }: ItineraryTimelineProps) {
    const [activeDay, setActiveDay] = useState(0)
    const [isAutoScrolling, setIsAutoScrolling] = useState(false)
    const [isClient, setIsClient] = useState(false)
    const [carPosition, setCarPosition] = useState(0)
    const [lineHeight, setLineHeight] = useState(0)

    const itineraryRef = useRef<HTMLDivElement>(null)
    const dayRefs = useRef<(HTMLDivElement | null)[]>([])
    const badgeRefs = useRef<(HTMLButtonElement | null)[]>([])
    const autoScrollTimerRef = useRef<NodeJS.Timeout | null>(null)

    useEffect(() => {
        setIsClient(true)
    }, [])

    const jumpToDay = (dayIndex: number) => {
        const dayElement = dayRefs.current[dayIndex]
        if (dayElement) {
            const offset = 120
            const elementPosition = dayElement.getBoundingClientRect().top + window.pageYOffset
            const offsetPosition = elementPosition - offset

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            })
            setActiveDay(dayIndex)
        }
    }

    const startAutoScroll = () => {
        if (isAutoScrolling) {
            stopAutoScroll()
            return
        }

        setIsAutoScrolling(true)
        let currentDay = 0

        const scrollToNextDay = () => {
            if (currentDay < itinerary.length) {
                jumpToDay(currentDay)
                currentDay++
                autoScrollTimerRef.current = setTimeout(scrollToNextDay, 3000)
            } else {
                setIsAutoScrolling(false)
            }
        }

        scrollToNextDay()
    }

    const stopAutoScroll = () => {
        if (autoScrollTimerRef.current) {
            clearTimeout(autoScrollTimerRef.current)
            autoScrollTimerRef.current = null
        }
        setIsAutoScrolling(false)
    }

    useEffect(() => {
        if (!isClient) return

        const handleScroll = () => {
            if (!itineraryRef.current || dayRefs.current.length === 0 || badgeRefs.current.length === 0) return

            const viewportHeight = window.innerHeight
            const triggerPoint = viewportHeight * 0.5

            let newActiveDay = 0
            for (let i = dayRefs.current.length - 1; i >= 0; i--) {
                const dayElement = dayRefs.current[i]
                if (dayElement) {
                    const dayTop = dayElement.getBoundingClientRect().top
                    if (dayTop <= triggerPoint) {
                        newActiveDay = i
                        break
                    }
                }
            }
            setActiveDay(newActiveDay)

            const activeBadge = badgeRefs.current[newActiveDay]
            const activeDay = dayRefs.current[newActiveDay]

            if (activeBadge && activeDay && itineraryRef.current) {
                const badgeTopOffset = 8
                const badgeHeight = 48
                const badgeCenterOffset = badgeTopOffset + (badgeHeight / 2)
                const dayOffsetTop = activeDay.offsetTop
                const position = dayOffsetTop + badgeCenterOffset

                setCarPosition(position)
                setLineHeight(position)
            }
        }

        const initializePosition = () => {
            const initialPosition = 32
            setCarPosition(initialPosition)
            setLineHeight(initialPosition)
        }

        const timer = setTimeout(() => {
            initializePosition()
            handleScroll()
        }, 100)

        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('scroll', handleScroll)
            clearTimeout(timer)
            stopAutoScroll()
        }
    }, [itinerary, isClient])

    if (!isClient) {
        return <div className="animate-pulse h-96 bg-muted rounded-lg" />
    }

    return (
        <div className="pb-8 border-b border-gray-200" ref={itineraryRef}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <h2 className="text-2xl font-semibold text-foreground">Detailed itinerary</h2>
                <Button
                    onClick={startAutoScroll}
                    variant={isAutoScrolling ? "destructive" : "outline"}
                    size="sm"
                    className="gap-2 w-full sm:w-auto"
                >
                    {isAutoScrolling ? (
                        <>
                            <X className="h-4 w-4" />
                            Stop Tour
                        </>
                    ) : (
                        <>
                            <Car className="h-4 w-4" />
                            Auto Tour
                        </>
                    )}
                </Button>
            </div>

            <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary/10 to-primary/5 hidden sm:block" />

                {/* Active Progress Line */}
                <div
                    className="absolute left-6 w-0.5 bg-gradient-to-b from-primary via-primary to-primary/60 transition-all duration-700 ease-out hidden sm:block"
                    style={{ height: `${lineHeight}px` }}
                />

                {/* Moving Car Indicator */}
                <div
                    className="absolute left-6 w-14 h-14 transition-all duration-700 ease-out z-10 hidden sm:block"
                    style={{
                        top: `${carPosition}px`,
                        transform: 'translate(-50%, -50%)'
                    }}
                >
                    <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
                    <div className="absolute inset-0.5 rounded-full bg-primary/40" />
                    <div className="absolute inset-1 rounded-full bg-primary shadow-2xl flex items-center justify-center ring-4 ring-primary/30">
                        <Car className="h-6 w-6 text-primary-foreground" />
                    </div>
                </div>

                <div className="space-y-8">
                    {itinerary.map((day, index) => (
                        <div
                            key={index}
                            ref={(el) => { dayRefs.current[index] = el }}
                            className={`relative pl-12 sm:pl-16 transition-all duration-500 ${index <= activeDay ? 'opacity-100' : 'opacity-50'
                                }`}
                        >
                            {/* Day Badge */}
                            <button
                                onClick={() => jumpToDay(index)}
                                ref={(el) => { badgeRefs.current[index] = el }}
                                className={`absolute left-0 top-2 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 flex items-center justify-center transition-all duration-500 cursor-pointer hover:scale-125 ${index === activeDay
                                        ? 'border-primary bg-primary scale-110 shadow-xl'
                                        : index < activeDay
                                            ? 'border-primary bg-primary shadow-lg'
                                            : 'border-gray-200 bg-background shadow-md hover:border-primary/50'
                                    }`}
                                aria-label={`Jump to Day ${day.day}`}
                            >
                                <span
                                    className={`font-bold text-base sm:text-lg transition-colors duration-500 ${index <= activeDay ? 'text-primary-foreground' : 'text-muted-foreground'
                                        }`}
                                >
                                    {day.day}
                                </span>
                            </button>

                            {/* Content Card */}
                            <div
                                className={`rounded-xl p-4 sm:p-6 transition-all duration-500 border ${index === activeDay
                                        ? 'bg-primary/5 border-primary/50 shadow-xl scale-[1.02]'
                                        : index < activeDay
                                            ? 'bg-muted/30 border-gray-200 hover:bg-muted/50 shadow-lg'
                                            : 'bg-background border-gray-200 hover:bg-muted/20 shadow-md'
                                    }`}
                            >
                                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
                                    <div
                                        className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold transition-colors duration-500 ${index === activeDay
                                                ? 'bg-primary text-primary-foreground'
                                                : index < activeDay
                                                    ? 'bg-primary/20 text-primary'
                                                    : 'bg-muted text-muted-foreground'
                                            }`}
                                    >
                                        <Calendar className="h-4 w-4" />
                                        Day {day.day}
                                    </div>
                                    <ChevronRight className={`h-4 w-4 transition-colors hidden sm:block ${index === activeDay ? 'text-primary' : 'text-muted-foreground'
                                        }`} />
                                    <h3
                                        className={`text-lg sm:text-xl font-bold transition-colors duration-500 break-words ${index === activeDay ? 'text-primary' : 'text-foreground'
                                            }`}
                                    >
                                        {day.title}
                                    </h3>
                                </div>

                                <div className="space-y-3">
                                    {day.activities.map((activity, actIndex) => (
                                        <div
                                            key={actIndex}
                                            className="flex items-start gap-3 text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                                                <Clock className="h-3 w-3 text-primary" />
                                            </div>
                                            <span className="text-sm leading-relaxed break-words">{activity}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
