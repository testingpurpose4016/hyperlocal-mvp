/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
/**
 * SignUpScreen - Uses Clerk's prebuilt SignUp component
 *
 * This screen provides a clean registration experience using Clerk's
 * built-in UI components, which handle all sign-up flows including:
 * - Email/Password
 * - OAuth (Google, GitHub, etc.)
 * - Phone number (SMS)
 * - Email verification
 */
import * as React from "react";
import { SignUp } from "@clerk/clerk-react";

export const SignUpScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <SignUp
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "bg-card shadow-lg",
            headerTitle: "text-foreground",
            headerSubtitle: "text-muted-foreground",
            socialButtonsBlockButton: "border-input hover:bg-accent",
            formButtonPrimary:
              "bg-primary text-primary-foreground hover:bg-primary/90",
            footerActionLink: "text-primary hover:text-primary/90",
            formFieldInput: "border-input bg-background text-foreground",
            formFieldLabel: "text-foreground",
            identityPreviewText: "text-foreground",
            identityPreviewEditButton: "text-primary",
          },
        }}
        routing="path"
        path="/signup"
        signInUrl="/signin"
        afterSignInUrl="/directory"
        afterSignUpUrl="/directory"
      />
    </div>
  );
};
