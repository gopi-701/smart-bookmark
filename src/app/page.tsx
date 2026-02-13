
import { createClient } from '@/utils/supabase/server'
import Login from '@/components/auth/Login'
import { Button } from '@/components/ui/button'
import { LogOut } from 'lucide-react'
import AddBookmarkForm from '@/components/AddBookmarkForm'
import BookmarkList from '@/components/BookmarkList'

export default async function Home() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        return <Login />
    }

    // Fetch initial bookmarks
    const { data: bookmarks } = await supabase
        .from('bookmarks')
        .select('*')
        .order('created_at', { ascending: false })

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
            <div className="max-w-5xl mx-auto">
                <div className="flex justify-between items-center mb-8 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                            {user.email?.[0].toUpperCase()}
                        </div>
                        <div>
                            <h1 className="text-xl font-bold tracking-tight">Smart Bookmarks</h1>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                    </div>

                    <form action="/auth/signout" method="post">
                        <Button variant="outline" size="sm" className="gap-2">
                            <LogOut className="w-4 h-4" />
                            Sign Out
                        </Button>
                    </form>
                </div>

                <AddBookmarkForm />

                <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Your Collection</h2>
                <BookmarkList initialBookmarks={bookmarks || []} />
            </div>
        </div>
    )
}
