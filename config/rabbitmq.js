import "./env.js";
import { getEnv } from "./env.js";

export const RABBITMQ_URL = getEnv("RABBITMQ_URL");
export const RESERVATION_QUEUE = getEnv("RESERVATION_QUEUE", "reservations");
