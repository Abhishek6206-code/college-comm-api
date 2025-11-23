import multer from "multer";
import pkg from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const storageModule = pkg && pkg.default ? pkg.default : pkg;
const CloudinaryStorageCandidate =
  storageModule.CloudinaryStorage ?? storageModule;

function makeCloudinaryStorage(opts) {
  try {
    return new CloudinaryStorageCandidate(opts);
  } catch {
    return CloudinaryStorageCandidate(opts);
  }
}

const imageStorage = makeCloudinaryStorage({
  cloudinary,
  params: {
    folder: "collegeCommunity",
    resource_type: "image",
  },
});

const fileStorage = makeCloudinaryStorage({
  cloudinary,
  params: {
    folder: "collegeCommunity",
    resource_type: "raw",
  },
});

export const uploadImage = multer({ storage: imageStorage });
export const uploadFile = multer({ storage: fileStorage });
