import conf from "../conf/conf";
import { Client, Account, ID, Databases,Storage, Query } from "appwrite";

export class Service{
    client = new Client();
    databases;
    bucket;

    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl) // Your Appwrite Endpoint
            .setProject(conf.appwriteProjectId); // Your Appwrite Project ID

            this.databases = new Databases(this.client);
            this.bucket = new Storage(this.client);

    }

    async createPost({title,slug,content,featuredImage,status,userId}){
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId, // Database ID
                conf.appwriteCollectionId, // Collection ID
                slug, // Document ID (slug)
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId,

                }
            )
        } catch (error) {
            console.error("Error creating post:", error);
            throw error;
            
        }
    }

    async updatePost(slug,{title,content,featuredImage,status}){
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId, // Database ID
                conf.appwriteCollectionId, // Collection ID
                slug, // Document ID (slug)
                {
                    title,
                    content,
                    featuredImage,
                    status,
                }
            )
        } catch (error) {
            console.error("Error updating post:", error);
            throw error;
            
        }
    }

    async deltePost(slug){
       try {
         await this.databases.deleteDocument(
            conf.appwriteDatabaseId, // Database ID
            conf.appwriteCollectionId, // Collection ID
            slug // Document ID (slug)
        );

        return true;
        
       } catch (error) {

           console.error("Error deleting post:", error);
           throw error;
           return false;

       }
    }

    async getPost(slug){

        try {
            return await thus.databases.getDocument(
                conf.appwriteDatabaseId, // Database ID
                conf.appwriteCollectionId, // Collection ID
                slug, // Document ID (slug)
            )
        } catch (error) {
            console.error("Error getting posts:", error);
            throw error;
        }
    }

    async getPosts(queries = [Query.equal("status","active")]){
        try {
            return await this.databases.listDocuments(

                conf.appwriteDatabaseId, // Database ID
                conf.appwriteCollectionId, // Collection ID
                queries // Queries to filter documents
            );  
        } catch (error) {
            console.error("Error getting posts:", error);
            throw error;
        }

    }

    
    //File Services
    async uploadFile(file){
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketId, // Bucket ID
                ID.unique(), // Unique file ID
                file // File to upload
            );
        } catch (error) {
            console.error("Error uploading file:", error);
            throw error;
            return false;
        }
    }

    async delteFile(fileId){
        try {
            await this.bucket.deleteFile(
                conf.appwriteBucketId, // Bucket ID
                fileId // File ID to delete
            );
            return true;
        } catch (error) {
            console.error("Error deleting file:", error);
            throw error;
            return false;
        }
    }

    getFilePreview(fileId){
        return this.bucket.getFilePreview(
            conf.appwriteBucketId, // Bucket ID
            fileId // File ID
         
        );
    }

}


const service = new Service();
export default service