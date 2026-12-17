"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex w-full min-h-[46px] rounded-form border border-mm-ink/20 bg-white px-4 py-2.5 text-sm text-mm-ink placeholder:text-mm-soft/60 transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:border-mm-accent focus-visible:ring-2 focus-visible:ring-mm-accent/20 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex w-full min-h-[112px] rounded-form border border-mm-ink/20 bg-white px-4 py-3 text-sm text-mm-ink placeholder:text-mm-soft/60 transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:border-mm-accent focus-visible:ring-2 focus-visible:ring-mm-accent/20 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Input, Textarea };
