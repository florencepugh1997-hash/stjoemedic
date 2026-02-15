'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { AlertCircle, ArrowLeft, Send } from 'lucide-react'
import Link from 'next/link'

export default function EmergencyPage() {
    const [formData, setFormData] = useState({
        name: '',
        studentId: '',
        location: '',
        emergencyType: '',
        message: ''
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        const whatsappNumber = '2349117963671'
        const message = `🚨 *EMERGENCY REPORT* 🚨\n\n*Name:* ${formData.name}\n*Student ID:* ${formData.studentId}\n*Location:* ${formData.location}\n*Type:* ${formData.emergencyType}\n*Details:* ${formData.message}`

        const encodedMessage = encodeURIComponent(message)
        window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank')
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    return (
        <div className="min-h-screen bg-neutral-50 pt-24 pb-12 px-6">
            <div className="max-w-2xl mx-auto">
                <Link
                    href="/"
                    className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Home
                </Link>

                <Card className="border-t-4 border-t-red-600 shadow-xl overflow-hidden">
                    <CardHeader className="bg-red-50/50 pb-8">
                        <div className="flex items-center gap-3 text-red-600 mb-2">
                            <AlertCircle className="w-8 h-8" />
                            <CardTitle className="text-3xl font-bold">Emergency Report Form</CardTitle>
                        </div>
                        <CardDescription className="text-base text-neutral-600">
                            Immediate medical assistance. This form will connect you directly to our medical personnel on WhatsApp.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="text-sm font-bold">Full Name</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        required
                                        placeholder="Enter your full name"
                                        className="h-12 border-neutral-300 focus:ring-red-500"
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="studentId" className="text-sm font-bold">Student ID Number</Label>
                                    <Input
                                        id="studentId"
                                        name="studentId"
                                        required
                                        placeholder="e.g. STJ-2024-001"
                                        className="h-12 border-neutral-300 focus:ring-red-500"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="location" className="text-sm font-bold">Current Location / Room Number</Label>
                                <Input
                                    id="location"
                                    name="location"
                                    required
                                    placeholder="e.g. Hall A, Rooom 302"
                                    className="h-12 border-neutral-300 focus:ring-red-500"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="emergencyType" className="text-sm font-bold">Type of Emergency</Label>
                                <Input
                                    id="emergencyType"
                                    name="emergencyType"
                                    required
                                    placeholder="e.g. Difficulty breathing, Fainting, Injury"
                                    className="h-12 border-neutral-300 focus:ring-red-500"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="message" className="text-sm font-bold">Brief Details</Label>
                                <Textarea
                                    id="message"
                                    name="message"
                                    required
                                    placeholder="Describe the situation briefly..."
                                    className="min-h-[120px] border-neutral-300 focus:ring-red-500"
                                    onChange={handleChange}
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-14 text-lg font-bold bg-red-600 hover:bg-black text-white transition-all shadow-lg hover:shadow-xl"
                            >
                                <Send className="w-5 h-5 mr-2" />
                                Submit Emergency Report
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
