import os
from pymongo import MongoClient
from PIL import Image
import torch
import torchvision.transforms as transforms
import torchvision.models as models
import numpy as np

# --- Cấu hình MongoDB ---
MONGO_URI = "mongodb://localhost:27017"
DB_NAME = "library_db"
COLLECTION_NAME = "saches"  # collection Sach trong MongoDB

client = MongoClient(MONGO_URI)
db = client[DB_NAME]
collection = db[COLLECTION_NAME]

# --- Model ResNet18 ---
model = models.resnet18(pretrained=True)
model.eval()
feature_extractor = torch.nn.Sequential(*list(model.children())[:-1])

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406],
                         std=[0.229, 0.224, 0.225])
])

# --- Hàm tính embedding ---
def get_embedding(image_path):
    try:
        img = Image.open(image_path).convert('RGB')
        img_tensor = transform(img).unsqueeze(0)
        with torch.no_grad():
            features = feature_extractor(img_tensor)
        embedding = features.squeeze().numpy().flatten().tolist()
        return embedding
    except Exception as e:
        print(f"Error processing {image_path}: {e}")
        return None

# --- Lấy tất cả sách ---
books = list(collection.find({}))
total_books = len(books)
updated_count = 0
skipped_count = 0

# Thư mục uploads thực tế
UPLOADS_DIR = r"D:/CT449_PTUD_WEB/B2207576_TranTruongNgocUyen_LibraryManagement/LibraryManagement_Backend/uploads"


for book in books:
    img_path = book.get("imagePath")
    if not img_path:
        print(f"Skipping '{book.get('tenSach')}' - imagePath is missing")
        skipped_count += 1
        continue

    abs_path = os.path.join(UPLOADS_DIR, os.path.basename(img_path))
    if not os.path.exists(abs_path):
        print(f"Skipping '{book.get('tenSach')}' - file not found at {abs_path}")
        skipped_count += 1
        continue

    embedding = get_embedding(abs_path)
    if embedding:
        collection.update_one({"_id": book["_id"]}, {"$set": {"embedding": embedding}})
        print(f"Updated embedding for '{book.get('tenSach')}'")
        updated_count += 1


print(f"\nFinished! Total books: {total_books}, Updated: {updated_count}, Skipped: {skipped_count}")
