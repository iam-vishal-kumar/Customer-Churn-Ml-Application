
import { checkBackendHealth } from "./api";

async function testBackendConnection() {
  try {
    const result = await checkBackendHealth();

    console.log("Backend Connected:", result);
  } catch (error) {
    console.error("Backend Connection Failed:", error);
  }
}

testBackendConnection();
