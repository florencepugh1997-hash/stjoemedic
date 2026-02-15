'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, PhoneCall } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navLinks = [
    { name: 'Our Medical Personnels', href: '#personnel' },
    { name: 'Check Medic Status', href: '#status' },
    { name: 'Contact Us', href: '#contact' },
]

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
                isScrolled
                    ? 'bg-white/80 backdrop-blur-md shadow-md py-3'
                    : 'bg-transparent'
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link
                    href="/"
                    className={cn(
                        "text-2xl font-extrabold tracking-tight transition-colors",
                        isScrolled ? "text-primary" : "text-white"
                    )}
                >
                    St. Joe <span className="text-red-600">Medic</span> App
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-semibold transition-colors hover:text-red-500",
                                isScrolled ? "text-foreground" : "text-white/90"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link href="/emergency">
                        <Button
                            className="bg-red-600 hover:bg-black text-white font-bold transition-all"
                            size="sm"
                        >
                            <PhoneCall className="w-4 h-4 mr-2" />
                            Emergency
                        </Button>
                    </Link>
                </div>

                {/* Mobile menu button */}
                <button
                    className={cn(
                        "md:hidden p-2 rounded-md transition-colors",
                        isScrolled ? "text-foreground" : "text-white"
                    )}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Navigation */}
            <div
                className={cn(
                    "md:hidden fixed inset-x-0 top-[72px] bg-white border-b shadow-lg transition-all duration-300 flex flex-col p-6 gap-4",
                    isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
                )}
            >
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="text-lg font-medium text-foreground hover:text-red-600 border-b pb-2"
                        onClick={() => setIsOpen(false)}
                    >
                        {link.name}
                    </Link>
                ))}
                <Link href="/emergency">
                    <Button
                        className="bg-red-600 hover:bg-black text-white font-bold w-full py-6"
                        onClick={() => setIsOpen(false)}
                    >
                        <PhoneCall className="w-4 h-4 mr-2" />
                        Emergency Hotline
                    </Button>
                </Link>
            </div>
        </nav>
    )
}
