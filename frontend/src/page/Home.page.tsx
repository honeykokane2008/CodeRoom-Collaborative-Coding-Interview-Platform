
import Header from "@/components/ui/header"
import { Link } from "react-router-dom"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/shadcn/card.tsx"
import { Button } from "@/components/shadcn/button.tsx"

const Home = () => {
  return (
    <>
      <div className="flex w-full items-center justify-center p-4 gap-2.5">
        <Card className="w-auto max-w-1/4">
          <CardHeader>
            <CardTitle className="align-text-top">New to CoodRoom?</CardTitle>

          </CardHeader>
          <CardContent>
            <p>Thanks for joining CoodRoom! Get started by creating your first project.</p>
          </CardContent>
          <CardFooter>
            <Button>
              <Link to="/register">Register </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="w-auto max-w-1/4">
          <CardHeader>
            <CardTitle className="align-text-top">Old to CoodRoom?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>continu your old projects from where you left them.</p>
          </CardContent>
          <CardFooter>
            <Button>
              <Link to="/signUp">Sign Up </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </>
  )
}

export default Home
