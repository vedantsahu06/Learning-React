import conf from "../conf/conf";
import { Client, Account, ID } from "appwrite";

export class AuthService{
    client = new Client();
    account;

    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl) // Your Appwrite Endpoint
            .setProject(conf.appwriteProjectId); // Your Appwrite Project ID

        this.account = new Account(this.client);
    }

    async createAccount({email,password,name}){
        try{
           const userAccount = await this.account.create(
                ID.unique(), // Unique user ID
                email, // User email
                password, // User password
                name // User name
            );

            if (userAccount) {
                //call another method
                console.log("Account created successfully:", userAccount);
            }
            else{
                userAccount;
            }
        }catch (error) {
            console.error("Error creating account:", error);
            throw error;
        }
}

    async login({email,password}){
        try{
            await this.account.createEmailPasswordSession(email, password);
            return this.login({email, password}); // Call the login method again to ensure session is established
        }catch (error) {
            console.error("Error logging in:", error);
            throw error;
        }
}

    async getCurrentUser(){
    try{
        return await this.account.get();
    }catch (error) {
        console.error("Error getting current user:", error);
        throw error;
    }

    return null; // If no user is logged in, return null
}


    async logout(){
    try{
        await this.account.deleteSessions(); // Deletes the current session
        console.log("User logged out successfully");
    }catch (error) {
        console.error("Error logging out:", error);
        throw error;
    }

}
}


const authService = new AuthService();

export default authService;