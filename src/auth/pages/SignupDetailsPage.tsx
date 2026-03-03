// import { useState } from "react";
// import { useRouter, useSearch } from "@tanstack/react-router";
// import api from "@/lib/axios";

// export default function SignupDetailsPage() {
//   const { email } = useSearch({ strict: false });
//   const router = useRouter();

//   const [password, setPassword] = useState("");
//   const [orgName, setOrgName] = useState("");

//   const submit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     const res = await api.post("auth/signup/", {
//       email,
//       password,
//       organization_name: orgName,
//     });

//     localStorage.setItem("access_token", res.data.access);
//     localStorage.setItem("refresh_token", res.data.refresh);

//     router.navigate({ to: "/" });
//   };

//   return (
//     <form onSubmit={submit}>
//       <p>{email}</p>

//       <input
//         placeholder="Organization name"
//         value={orgName}
//         onChange={(e) => setOrgName(e.target.value)}
//       />

//       <input
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />

//       <button type="submit">Create account</button>
//     </form>
//   );
// }
import { GalleryVerticalEnd } from "lucide-react"

import { SignupFormDetails } from "@/auth/components/signup-details-org"

export default function SignupPage() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <a href="#" className="flex items-center gap-2 self-center font-medium">
          <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            <GalleryVerticalEnd className="size-4" />
          </div>
          Magfrai
        </a>
        <SignupFormDetails />
      </div>
    </div>
  )
}
