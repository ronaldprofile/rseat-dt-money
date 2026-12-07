// Works in cents so 0.1 + 0.2 does not leave a fake partial payment
export const toCents = (value: number) => Math.round(value * 100)

export const fromCents = (cents: number) => cents / 100
