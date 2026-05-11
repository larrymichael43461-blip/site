import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const shipments = db.shipments.getAll();
    return NextResponse.json(shipments);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch shipments' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      senderName,
      senderEmail,
      senderPhone,
      pickupAddress,
      receiverName,
      receiverEmail,
      receiverPhone,
      deliveryAddress,
      packageSize,
      estimatedDistance,
    } = body;

    // Generate tracking ID
    const prefix = 'NG';
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    let trackingId = prefix + '-';
    for (let i = 0; i < 2; i++) {
      trackingId += letters[Math.floor(Math.random() * letters.length)];
    }
    for (let i = 0; i < 8; i++) {
      trackingId += numbers[Math.floor(Math.random() * numbers.length)];
    }

    // Calculate price
    const basePrices: Record<string, number> = {
      small: 500,
      medium: 1000,
      large: 1500,
    };
    const basePrice = basePrices[packageSize] || 500;
    const distanceFee = estimatedDistance * 10;
    const price = basePrice + distanceFee;

    // Create shipment with random coordinates (Lagos area)
    const shipment = db.shipments.create({
      trackingId,
      senderName,
      senderEmail,
      senderPhone,
      pickupAddress,
      receiverName,
      receiverEmail,
      receiverPhone,
      deliveryAddress,
      packageSize,
      estimatedDistance,
      price,
      status: 'pending',
      latitude: 6.5244 + (Math.random() - 0.5) * 0.5,
      longitude: 3.3792 + (Math.random() - 0.5) * 0.5,
    });

    return NextResponse.json(shipment, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create shipment' }, { status: 500 });
  }
}
