import { handleSampleRequestHttp } from "../server/sampleRequestNeon";

export function POST(request: Request) {
  return handleSampleRequestHttp(request);
}

export function GET(request: Request) {
  return handleSampleRequestHttp(request);
}
