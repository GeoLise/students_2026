import Elysia from "elysia";
import z from "zod/v4";
import { categoriesRouter } from "./categories";

export const app = new Elysia({
  prefix: "/api",
}).use(categoriesRouter);
