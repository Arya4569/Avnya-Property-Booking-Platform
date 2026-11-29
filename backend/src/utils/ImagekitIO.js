// ---- where user photos are stored ----
// Images are NOT kept in our database. We send them to
// ImageKit and save only the link they give back.
import ImageKit from "imagekit";
import dotenv from "dotenv";


// load the keys from .env before we use them
dotenv.config({ path: ".env" });
// Connect once here, then every file can import and use it.
// publicKey  - can be seen by anyone
// privateKey - secret, never on GitHub
// urlEndpoint - our folder address on ImageKit
const hasImageKitConfig =
  process.env.IMAGEKIT_PUBLICKEY &&
  process.env.IMAGEKIT_PRIVATEKEY &&
  process.env.IMAGEKIT_URLENDPOINT;

let imagekit = hasImageKitConfig
  ? new ImageKit({
      publicKey: process.env.IMAGEKIT_PUBLICKEY,
      privateKey: process.env.IMAGEKIT_PRIVATEKEY,
      urlEndpoint: process.env.IMAGEKIT_URLENDPOINT,
    })
  : {
      upload: async () => {
        throw new Error(
          "ImageKit is not configured. Set IMAGEKIT_PUBLICKEY, IMAGEKIT_PRIVATEKEY, and IMAGEKIT_URLENDPOINT."
        );
      },
    };


// authController uses this as imagekit.upload(...)
export default imagekit;
