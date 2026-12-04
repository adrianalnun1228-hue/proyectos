import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRETS_KEY = os.getenv("CLAVE_ULTRASECRETA")
    MYSQL_HOST = os.getenv("MYSQL_HOST")
    MYSQL_USER = os.getenv("MYSQL_USER")
    MYSQL_PASSWORD = os.getenv("MYSQL_PASSWORD")
    MYSQL_DB = os.getenv("MYSQL_DATABASE")
    JWT_SECRET_KEY= os.getenv("JWT_SECRET_KEY")

  