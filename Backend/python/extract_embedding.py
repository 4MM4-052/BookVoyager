from fastapi import FastAPI, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import io
import torch
import torchvision.models as models
import torchvision.transforms as transforms

app = FastAPI()

# CORS cho frontend Vue
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Model + transform
model = models.resnet18(weights=models.ResNet18_Weights.IMAGENET1K_V1)
model.eval()
feature_extractor = torch.nn.Sequential(*list(model.children())[:-1])
transform = transforms.Compose([
    transforms.Resize((224,224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485,0.456,0.406],
                         std=[0.229,0.224,0.225])
])

@app.post("/api/search-by-image")
async def search_by_image(file: UploadFile = None, imageUrl: str = Form(None)):
    try:
        if file:
            img = Image.open(file.file).convert('RGB')
        elif imageUrl:
            import requests
            response = requests.get(imageUrl)
            img = Image.open(io.BytesIO(response.content)).convert('RGB')
        else:
            return {"error": "Chưa gửi file hoặc URL"}

        img_tensor = transform(img).unsqueeze(0)   
        with torch.no_grad():
            features = feature_extractor(img_tensor)
        embedding = features.squeeze().numpy().flatten().tolist()
        return {"embedding": embedding}

    except Exception as e:
        return {"error": str(e)}
