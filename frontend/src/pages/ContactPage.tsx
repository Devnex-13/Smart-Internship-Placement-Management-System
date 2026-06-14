import { PublicLayout } from '../components/layout/DashboardLayout'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input, Textarea } from '../components/ui/Input'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Message sent. Our team will respond within 24 hours.')
  }

  return (
    <PublicLayout>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold">Contact</h1>
        <Card className="mt-6">
          <form className="space-y-4" onSubmit={onSubmit}>
            <Input placeholder="Full name" required />
            <Input type="email" placeholder="Email" required />
            <Textarea rows={5} placeholder="How can we help?" required />
            <Button type="submit">Send message</Button>
          </form>
        </Card>
      </div>
    </PublicLayout>
  )
}
