import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth } from "./config";

type ProviderType = "google" | "email";
type UserCredentials = {
    email: string;
    password: string;
};

async function signInTry(providerType: ProviderType, userCredentials?: UserCredentials) {
    switch (providerType) {
        case "google":
            try {
                const googleProvider = new GoogleAuthProvider();
                await signInWithPopup(auth, googleProvider);
            } catch (e) {
                throw e;
            }
            break;
        case "email":
            try {
                if (!userCredentials) {
                    throw new Error("user credentials not provided.");
                }
                await signInWithEmailAndPassword(auth, userCredentials.email, userCredentials.password);
            } catch (err) {
                throw err;
            }
            break; 
        default: 
            throw new Error("unimplemented auth method called"); 
    }
}
