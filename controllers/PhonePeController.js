import {
  StandardCheckoutClient,
  Env,
  MetaInfo,
  StandardCheckoutPayRequest,
  CreateSdkOrderRequest,
} from "pg-sdk-node";
import { randomUUID } from "crypto";

const clientId = "TEST-M23HEGWJ32YKO_25083";
const clientSecret = "YTJhNzA4YjEtOWE2Zi00ZDc4LTk4YzEtNjhiZWIwNDQ1MGY2";
const clientVersion = 1;
const BASE_URL = "https://api-preprod.phonepe.com/apis/pg-sandbox/pg/v1/pay";
const NEXT_PUBLIC_BASE_URL = "http://localhost:3000";

const client = StandardCheckoutClient.getInstance(
  clientId,
  clientSecret,
  clientVersion,
  Env.SANDBOX // Change to Env.PRODUCTION when live
);

export const createPayment = async (req, res) => {
  try {
    // Get amount from request, default to 100
    const amount = req.body.amount ? Number(req.body.amount) : 100;

    if (isNaN(amount) || amount <= 0) {
      return res.status(400).json({ success: false, error: "Invalid amount" });
    }

    const merchantOrderId = randomUUID();
    const redirectUrl = "http://localhost:3000/phonepe/success"; // dedicated callback route

    const metaInfo = MetaInfo.builder().udf1("udf1").udf2("udf2").build();

    const request = StandardCheckoutPayRequest.builder()
      .merchantOrderId(merchantOrderId)
      .amount(amount)
      .redirectUrl(redirectUrl)
      .metaInfo(metaInfo)
      .build();

    const response = await client.pay(request);

    return res.status(200).json(response);
  } catch (error) {
    console.error("PhonePe createPayment error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};


export const checkPaymentStatus = async (req, res) => {
  try {
    const { merchantOrderId } = req.params;
    const response = await client.getTransactionStatus(merchantOrderId);

    res.json(response);
  } catch (error) {
    console.error("PhonePe status error:", error);
    res.status(500).json({ error: error.message });
  }
};

export const createSdkOrder = async (req, res) => {
  try {
    const merchantOrderId = randomUUID();
    const amount = 1000;
    const redirectUrl = "https://redirectUrl.com";

    const request = CreateSdkOrderRequest.StandardCheckoutBuilder()
      .merchantOrderId(merchantOrderId)
      .amount(amount)
      .redirectUrl(redirectUrl)
      .build();

    client.createSdkOrder(request).then((response) => {
      const token = response.token;
      return res.status(200).json(token);
    });
  } catch (error) {
    console.error("PhonePe status error:", error);
    res.status(500).json({ error: error.message });
  }
};
