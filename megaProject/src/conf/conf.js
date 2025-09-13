const conf = {

  appwriteUrl: String(import.meta.env.VITE_APPWRITE_ENDPOINT) || "https://fra.cloud.appwrite.io/v1",
  appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
  appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
  appwriteCollectionId: String(import.meta.env.VITE_APPWRITE_COLLECTION_ID),
  appwriteBucketId: String(import.meta.env.VITE_APPWRITE_BUCKET_ID),

}
export default conf;



// Note: The environment variables are expected to be set in the .env file or through the build process.
//THIS METHOD IS USE IN PRODUCTION GRADE