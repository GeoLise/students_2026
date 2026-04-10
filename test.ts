import { schema } from "~/server/api";

const result = schema.parse({
  name: "sdfsdf",
  price: -10,
  description: "skdbfjhsdf",
});

console.log(result);
