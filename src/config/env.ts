import dotenv from "dotenv";

dotenv.config();

const getEnv = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`❌ Environment variable ${key} is missing`);
  }
  return value;
};

export const env = {
  PORT: Number(getEnv("PORT")),
  NODE_ENV: getEnv("NODE_ENV"),
  MONGO_URI: getEnv("MONGO_URI"),
};
