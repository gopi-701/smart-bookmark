
'use client'

import { createClient } from '@/utils/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Chrome } from 'lucide-react'

export default function Login() {
    const supabase = createClient()

    const handleLogin = async () => {
        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${location.origin}/auth/callback`,
            },
        })
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
            <Card className="w-[350px] shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold">Smart Bookmarks</CardTitle>
                    <CardDescription>Sign in to manage your collection</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button
                        className="w-full flex items-center gap-2"
                        onClick={handleLogin}
                    >
                        <Chrome className="w-4 h-4" />
                        Sign in with Google
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
