'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { Loader2 } from 'lucide-react'

export default function Home() {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(true)
    const [userName, setUserName] = useState<string | null>(null)

    useEffect(() => {
        const storedName = localStorage.getItem('ns_student_name')
        const storedEmail = localStorage.getItem('ns_student_email')

        if (!storedName || !storedEmail) {
            router.push('/register')
        } else {
            setUserName(storedName)
            setIsLoading(false)
        }
    }, [router])

    const handleReset = () => {
        localStorage.removeItem('ns_student_name')
        localStorage.removeItem('ns_student_email')
        router.push('/register')
    }

    if (isLoading) {
        return (
            <div className="flex h-screen w-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="container flex h-screen w-screen flex-col items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>マッチング待機中</CardTitle>
                    <CardDescription>
                        ようこそ、{userName}さん。マッチングを開始しますか？
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    <div className="flex items-center justify-center rounded-lg border border-dashed p-8">
                        <p className="text-muted-foreground">マッチング機能は準備中です...</p>
                    </div>

                    <Button className="w-full">マッチング開始</Button>

                    <Button variant="outline" onClick={handleReset} className="w-full">
                        登録情報をリセット
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
