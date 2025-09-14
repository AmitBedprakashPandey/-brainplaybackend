import { config } from "dotenv";
config();
import { Storage, File } from "megajs";
import multer from "multer";

// Multer memory storage
const memoryStorage = multer.memoryStorage();

export const uploadImageMulter = multer({
  storage: memoryStorage,
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      cb(new Error("Only image files are allowed!"), false);
    } else cb(null, true);
  },
});

export const uploadPdfMulter = multer({
  storage: memoryStorage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      cb(new Error("Only PDF files are allowed!"), false);
    } else cb(null, true);
  },
});

const MEGA_EMAIL = process.env.MEGA_EMAIL;
const MEGA_PASSWORD = process.env.MEGA_PASSWORD;


async function getOrCreateFolder(parent, folderName) {
  let folder = parent.children.find(
    (child) => child.name === folderName && child.directory
  );
  if (!folder) {
    folder = parent.mkdir(folderName);
    await folder.complete;
  }
  return folder;
}

// Upload Image
export const uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const megaStorage = await new Storage({
      email: MEGA_EMAIL,
      password: MEGA_PASSWORD,
    }).ready;

    const root = megaStorage.root; // root folder
    const targetFolder = await getOrCreateFolder(root, "olympiad");
    const imageFolder = await getOrCreateFolder(targetFolder, "image");

    const file = imageFolder.upload(req.file.originalname, req.file.buffer);

    file.on("complete", async () => {
      try {
        const uploadedFile = await file.complete; // ✅ this is the File object
        const link = await uploadedFile.link();
        res.json({
          success: true,
          folder: "/olympiad/image",
          previewLink: link.toString(), // now works
          name: uploadedFile.name,
        });
      } catch (err) {
        res
          .status(500)
          .json({ message: "Link generation failed", error: err.message });
      }
    });

    file.on("error", (err) => {
      res.status(500).json({ message: "Upload failed", error: err.message });
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Upload PDF
export const uploadPdf = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const megaStorage = await new Storage({
      email: MEGA_EMAIL,
      password: MEGA_PASSWORD,
    }).ready;

    const root = megaStorage.root;
    const targetFolder = await getOrCreateFolder(root, "olympiad");
    const pdfFolder = await getOrCreateFolder(targetFolder, "pdf");

    const file = pdfFolder.upload(req.file.originalname, req.file.buffer);

    file.on("complete", async () => {
      try {
        const uploadFile = await file.complete;
        const link = await uploadFile.link();

        res.json({
          success: true,
          downloadLink: link,
          folder: "/olympiad/pdf",
          name: req.file.originalname,
        });
      } catch (err) {
        res
          .status(500)
          .json({ message: "Failed to get link", error: err.message });
      }
    });

    file.on("error", (err) => {
      res.status(500).json({ message: "Upload failed", error: err.message });
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Download PDF by nodeId
export const downloadPdf = async (req, res) => {
  try {
    const { link } = req.query;
    if (!link) {
      return res.status(400).json({ message: "No link provided" });
    }

    const file = File.fromURL(link);
    await file.loadAttributes();

    res.setHeader("Content-Disposition", `attachment; filename="${file.name}"`);
    res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Transfer-Encoding", "binary");

    const stream = file.download();
    stream.pipe(res);
  } catch (error) {
    console.error("Error downloading PDF from MEGA:", error);
    res
      .status(500)
      .json({ message: "Failed to download PDF", error: error.message });
  }
};
