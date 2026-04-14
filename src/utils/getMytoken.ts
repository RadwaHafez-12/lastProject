

import { decode } from 'next-auth/jwt';
import { cookies } from 'next/headers';

export default async function getMytoken() {
  const mycookies = await cookies();
  
  const tokenFromCookies = mycookies.get("next-auth.session-token")?.value;
  if(tokenFromCookies== null){
    return null
  }

  if (!tokenFromCookies) {
    console.log("No token found in cookies");
    return null;
  }

  try {
    const tokenAfterDecoded = await decode({
      token: tokenFromCookies,
      secret: process.env.NEXTAUTH_SECRET!,
    });

    if (!tokenAfterDecoded) {
      return null;
    }

   
    return tokenAfterDecoded.realtoken; 
    
  } catch (error) {
    console.error("Decoding error:", error);
    return null;
  }
}
