from motor.motor_asyncio import AsyncIOMotorClient
from core.config import settings

class database:
    client: AsyncIOMotorClient = None

db = database()

async def connect_to_mongo():
    db.client = AsyncIOMotorClient(settings.MONGODB_URL)
    # Ping to test connection if needed
    
async def close_mongo_connection():
    if db.client:
        db.client.close()

def get_database():
    return db.client.get_database("patentgen_ai")
