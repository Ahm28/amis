import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function CardComp({
    label,
    description,
    children,
    ...props
}: React.ComponentProps<typeof Card> & {
    label?: string
    description?: string,
    children?: React.ReactNode
}) {
  return (
    <Card className="w-full" {...props}>
      <CardHeader>
        {
          label && (
            <CardTitle className='text-lg text-primary'>{label}</CardTitle>
          )
        }
        {
          description && (
            <CardDescription>{description}</CardDescription>
          )
        }
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  )
}
