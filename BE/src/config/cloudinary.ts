import { v2 as cloudinary } from "cloudinary";
import { devConfig } from "./dev.env";

cloudinary.config({
    cloud_name: devConfig.CLOUD_NAME as string,
    api_key: devConfig.API_KEY as string,
    api_secret: devConfig.API_SECRET as string,
});

export default cloudinary;
