import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface CardProps {
  cardTitle: string;
  cardDesc?: string;
  cardType: string;
  children: React.ReactNode;
}

const FormCard = ({ cardTitle, cardDesc, cardType, children }: CardProps) => {
  return (
    <div>
      <Card className="overflow-hidden p-0">
        <CardContent className="w-full h-full grid p-0 md:grid-cols-2">
          <div className="p-8">
            <CardHeader className="px-0 pb-6 space-y-4 ">
              <CardTitle
                className="text-2xl font-bold text-muted-foreground
              text-balance"
              >
                {cardTitle}
              </CardTitle>
              <CardDescription>{cardDesc}</CardDescription>
              <div
                className="after:border-border relative text-center text-sm after:absolute
                          after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t
                          "
              >
                <span className="bg-card text-muted-foreground relative z-10 px-2">
                  Or continue with
                </span>
              </div>
              <div className="grid grid-cols-2 gap-x-4">
                <Button type="button" variant={"outline"} className={"w-full"}>
                  Google
                </Button>
                <Button type="button" variant={"outline"} className={"w-full"}>
                  GitHub
                </Button>
              </div>
            </CardHeader>
            {children}
            <CardFooter className="mt-4">
              {cardType == "sign-in" ? (
                <p className="text-sm text-gray-500">
                  Don't have an account yet?{" "}
                  <Link href={`/sign-up`} className="text-blue-600">
                    Sign up
                  </Link>
                </p>
              ) : (
                <p className="text-sm text-gray-500">
                  Already have an account?{" "}
                  <Link href={"/sign-in"} className="text-blue-600">
                    Sign in
                  </Link>
                </p>
              )}
            </CardFooter>
          </div>
          <div
            className="bg-[radial-gradient(circle_500px_at_50%_200px,#c9F5BE,rgba(53,188,84,0.8))]
                              flex flex-col items-center justify-center gap-y-4"
          >
            <div className="flex items-center flex-col">
              <Image
                src={"/icons/logo.svg"}
                alt="OnePlace.ai"
                height={20}
                width={20}
                className="w-16 h-16"
              />
              <p className="text-2xl font-semibold text-green-800">
                OnePlace.ai
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FormCard;
