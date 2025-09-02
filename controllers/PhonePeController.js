import dotenv from "dotenv";
dotenv.config()
import axios from "axios";
import {
  StandardCheckoutClient,
  Env,
  MetaInfo,
  StandardCheckoutPayRequest,
} from "pg-sdk-node";
import { randomUUID } from "crypto";
import orderModel from "../Model/Order.js";
const clientId = process.env.PHONEPE_MERCHANT_ID;
const clientSecret = process.env.PHONEPE_SALT_KEY;
const clientVersion = process.env.PHONEPE_SALT_INDEX;

const client = StandardCheckoutClient.getInstance(
  clientId,
  clientSecret,
  clientVersion,
  Env.PRODUCTION
);

const requestBody = new URLSearchParams({
  client_version: "1",
  grant_type: "client_credentials",
  client_id: clientId,
  client_secret: clientSecret,
}).toString();

export async function getPhonePeToken(req, res) {
  try {
    const response = await axios.post(
      "https://api-preprod.phonepe.com/apis/pg-sandbox/v1/oauth/token",
      requestBody,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
      }
    );
    res.status(200).json(response.data);
  } catch (error) {
    console.error(
      "PhonePe token error:",
      error.response?.data || error.message
    );
    res.status(500).json({ error: "Failed to get PhonePe token" });
  }
}

export const createPayment = async (req, res) => {
  try {
    // Get amount from request, default to 100
    const { amount, redirectUrl } = req.body;

    if (isNaN(amount) || amount <= 0) {
      return res.status(400).json({ success: false, error: "Invalid amount" });
    }
    const merchantOrderId = randomUUID();
    const metaInfo = MetaInfo.builder().udf1("udf1").udf2("udf2").build();

    const request = StandardCheckoutPayRequest.builder()
      .merchantOrderId(merchantOrderId)
      .amount(amount * 100)
      .redirectUrl(redirectUrl)
      .metaInfo(metaInfo)
      .build();

    const response = await client.pay(request);
    console.log(response);

    return res.status(200).json({ response, merchantOrderId: merchantOrderId });
  } catch (error) {
    console.error("PhonePe createPayment error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

export const checkPaymentStatus = async (req, res) => {
  try {
    const { merchantOrderId } = req.params;

    console.log("Merchant Order ID:", merchantOrderId);
    // SDK call
    const response = await client.getOrderStatus(merchantOrderId);
    const state = { state: response.state.state };
    console.log(response);

    if(response.state === "COMPLETED"){
        const order = new orderModel(response)
      orderModel.create(order);
    }

    if (!state) {
      return res
        .status(404)
        .json({ error: "State not found in response", response });
    }

    res.json({state : response.state,orderId:response.orderId});
  } catch (error) {
    console.error("PhonePe status error:", error);
    res.status(500).json({ error: error.message });
  }
};
