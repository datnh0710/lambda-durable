# lambda-durable

This is the new Lambda Durable that can run upto 24h or a months

# Build
npm run build

# deloying
sam deploy --guided

# Testing
aws lambda invoke lambda-durable \
  --payload '{"orderId":"ORD-001","customerEmail":"test@example.com","amount":100}' \
  response.json

cat response.json