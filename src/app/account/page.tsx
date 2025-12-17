import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/logout-button";
import { getCurrentUser } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";

type AccountOrder = Prisma.OrderGetPayload<{
  include: { items: { include: { product: true } } };
}>;

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/account");
  }

  let orders: AccountOrder[] = [];
  let orderError: string | null = null;

  try {
    orders = await prisma.order.findMany({
      where: { userId: user.id },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    orderError = "Unable to load orders. Check your database connection.";
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-10">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-neutral-500">Signed in as</p>
          <p className="text-lg font-semibold text-neutral-900">
            {user.name ?? "Valued customer"}
          </p>
          <p className="text-sm text-neutral-500">{user.email}</p>
        </div>
        <LogoutButton />
      </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
            <h2 className="text-xl font-semibold">Orders</h2>
            <Link
              href="/"
              className="text-sm font-medium text-neutral-600 underline-offset-4 hover:underline"
            >
              Continue shopping
            </Link>
          </div>
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> Orders are permanent records once placed. Unlike your shopping cart (which you can modify anytime), orders cannot be deleted once submitted. Contact support if you need to cancel a pending order.
            </p>
          </div>

        {orderError ? (
          <p className="mt-4 text-sm text-red-600">{orderError}</p>
        ) : orders.length === 0 ? (
          <p className="mt-4 text-sm text-neutral-600">
            No orders yet. Your next purchase will show up here.
          </p>
        ) : (
          <ul className="mt-4 space-y-6">
            {orders.map((order: (typeof orders)[number]) => (
              <li
                key={order.id}
                className="rounded-xl border border-neutral-100 bg-neutral-50 p-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-neutral-500">
                      {order.createdAt.toLocaleDateString()} • {order.status}
                      {order.status === 'PENDING' && (
                        <span className="ml-2 text-xs text-amber-600 font-medium">
                          (Awaiting payment/processing)
                        </span>
                      )}
                      {order.status === 'PAID' && (
                        <span className="ml-2 text-xs text-green-600 font-medium">
                          (Payment received)
                        </span>
                      )}
                      {order.status === 'SHIPPED' && (
                        <span className="ml-2 text-xs text-blue-600 font-medium">
                          (Order shipped)
                        </span>
                      )}
                      {order.status === 'CANCELLED' && (
                        <span className="ml-2 text-xs text-red-600 font-medium">
                          (Order cancelled)
                        </span>
                      )}
                    </p>
                    <p className="text-base font-semibold">
                      {formatPrice(order.totalCents)}
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-neutral-700">
                    {order.items.length} items
                  </span>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                  {order.items.map((item: (typeof order.items)[number]) => (
                    <li key={item.id} className="flex justify-between">
                      <span>
                        {item.product?.name ?? "Item"} × {item.quantity}
                      </span>
                      <span>{formatPrice(item.unitPrice * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

