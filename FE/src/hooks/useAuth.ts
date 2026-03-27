import { useMutation } from "@tanstack/react-query";
import { loginUser, registerUser, type LoginPayload, type RegisterPayload } from "@/lib/api";

export function useLogin() {
    return useMutation({
        mutationFn: (payload: LoginPayload) => loginUser(payload),
    });
}

export function useRegister() {
    return useMutation({
        mutationFn: (payload: RegisterPayload) => registerUser(payload),
    });
}
