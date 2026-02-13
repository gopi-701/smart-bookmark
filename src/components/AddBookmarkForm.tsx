'use client'

import { useRef } from 'react'
import { addBookmark } from '@/app/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus } from 'lucide-react'

export default function AddBookmarkForm() {
    const formRef = useRef<HTMLFormElement>(null)

    const handleSubmit = async (formData: FormData) => {
        await addBookmark(formData)
        formRef.current?.reset()
    }

    return (
        <Card className="mb-8">
            <CardHeader>
                <CardTitle className="text-xl">Add New Bookmark</CardTitle>
            </CardHeader>
            <CardContent>
                <form
                    ref={formRef}
                    action={handleSubmit}
                    className="flex flex-col md:flex-row gap-4 items-end"
                >
                    <div className="grid w-full gap-1.5">
                        <Label htmlFor="title">Title</Label>
                        <Input
                            type="text"
                            id="title"
                            name="title"
                            placeholder="Google"
                            required
                        />
                    </div>
                    <div className="grid w-full gap-1.5">
                        <Label htmlFor="url">URL</Label>
                        <Input
                            type="url"
                            id="url"
                            name="url"
                            placeholder="https://google.com"
                            required
                        />
                    </div>
                    <Button type="submit" className="w-full md:w-auto">
                        <Plus className="w-4 h-4 mr-2" />
                        Add
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}
