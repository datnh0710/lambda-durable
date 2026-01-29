import { withDurableExecution, DurableContext } from '@aws-lambda-powertools/durable';

interface OrderEvent {
    orderId: string;
    customerEmail: string;
    amount: number;
}

export const handler = withDurableExecution(async (
    ctx: DurableContext,
    event: OrderEvent
) => {
    console.log(`Checking the orderID ${event.orderId}`);

    // Step 1: Validate order
    const isValid = await ctx.step('validate-order', async () => {
        console.log('Validating order...');
        // Simulate validation delay
        await sleep(1000);
        return event.amount > 0;
    });

    if (!isValid) {
        return { status: 'failed', reason: 'Invalid amount' };
    }

    // Step 2: Process payment
    const paymentId = await ctx.step('process-payment', async () => {
        console.log('Processing payment...');
        await sleep(2000);
        return `PAY-${Date.now()}`;
    });

    // Step 3: Send confirmation
    await ctx.step('send-confirmation', async () => {
        console.log(`Sending email to ${event.customerEmail}`);
        await sleep(500);
    });

    return {
        status: 'completed',
        orderId: event.orderId,
        paymentId: paymentId
    };
});

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
