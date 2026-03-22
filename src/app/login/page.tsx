"use client";

import LoginIcon from "@mui/icons-material/Login";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";

import BrandLogo from "@/components/common/brand-logo";
import { loginAdmin } from "@/lib/lms-api";
import { setToken } from "@/lib/storage";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const loginMutation = useMutation({
    mutationFn: loginAdmin,
    onSuccess: (data) => {
      setToken(data.token);
      router.replace("/courses");
    },
  });

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    loginMutation.mutate({ username, password });
  };

  return (
    <Container
      disableGutters
      maxWidth={false}
      className="flex min-h-[100dvh] items-center justify-center bg-[#F8FAFC] px-4 py-4 sm:px-6 sm:py-8 lg:px-8"
    >
      <Paper
        elevation={0}
        className="w-full max-w-5xl overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_20px_60px_-26px_rgba(15,23,42,0.35)] sm:rounded-[28px]"
      >
        <div className="grid grid-cols-1 lg:min-h-[620px] lg:grid-cols-3">
          <div className="border-b border-slate-200 bg-[linear-gradient(135deg,#EAF1FF_0%,#F8FAFC_58%,#DDE6F3_100%)] px-5 py-6 sm:px-8 sm:py-8 lg:hidden">
            <div className="inline-flex rounded-full border border-blue-200/80 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-600">
              Admin Console
            </div>
            <div className="mt-4 max-w-md">
              <Typography variant="h5" fontWeight={700} className="text-slate-900">
                Quản trị MiraiGo ở mọi kích thước màn hình
              </Typography>
              <Typography variant="body2" className="mt-2 text-slate-600">
                Đăng nhập để quản lý khóa học, nội dung và người dùng mà không bị vỡ layout trên
                mobile hoặc tablet.
              </Typography>
            </div>
          </div>

          <Stack
            spacing={4}
            component="form"
            onSubmit={onSubmit}
            className="mx-auto w-full max-w-xl justify-center px-5 py-8 sm:px-8 sm:py-10 lg:col-span-2 lg:mx-auto lg:w-3/4 lg:max-w-none lg:px-0"
          >
            <BrandLogo size="md" />

            <Stack spacing={1}>
              <Typography
                variant="h4"
                fontWeight={700}
                className="text-slate-900"
                sx={{ fontSize: { xs: "1.9rem", sm: "2.125rem" } }}
              >
                Sign in
              </Typography>
              <Typography variant="body2" className="text-slate-500">
                Sign in to manage courses, content, and users.
              </Typography>
            </Stack>

            {loginMutation.isError && (
              <Alert severity="error">
                {loginMutation.error instanceof Error
                  ? loginMutation.error.message
                  : "Sign in failed."}
              </Alert>
            )}

            <Stack spacing={2.25}>
              <TextField
                required
                label="Username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                autoFocus
                fullWidth
              />

              <TextField
                required
                label="Password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                fullWidth
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="Toggle password visibility"
                        edge="end"
                        onClick={() => setShowPassword((prev) => !prev)}
                      >
                        {showPassword ? (
                          <VisibilityOffRoundedIcon fontSize="small" />
                        ) : (
                          <VisibilityRoundedIcon fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Stack>

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={
                loginMutation.isPending || username.trim().length === 0 || password.length === 0
              }
              startIcon={<LoginIcon />}
              sx={{
                borderRadius: "14px",
                py: 1.35,
                textTransform: "none",
                fontWeight: 700,
                fontSize: "0.95rem",
                backgroundColor: "#4F83FF",
                "&:hover": { backgroundColor: "#3D73F3" },
              }}
            >
              {loginMutation.isPending ? "Signing in..." : "Sign in"}
            </Button>
          </Stack>

          <div className="relative hidden overflow-hidden border-l border-slate-200 bg-[#EAF1FF] lg:block">
            <div className="absolute inset-0 bg-gradient-to-br from-[#EAF1FF] via-[#F8FAFC] to-[#DDE6F3]" />
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 960 1120"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="miraigo-admin-squiggle"
                  width="220"
                  height="220"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M-20 55 C 20 18, 74 18, 120 55 S 216 92, 252 55"
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.5"
                  />
                  <path
                    d="M-36 152 C 4 114, 70 116, 108 152 S 196 188, 236 152"
                    fill="none"
                    stroke="#4F83FF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.34"
                  />
                  <circle cx="36" cy="190" r="3.2" fill="#CBD5E1" />
                  <circle cx="188" cy="34" r="3.2" fill="#93C5FD" />
                </pattern>
              </defs>
              <rect width="960" height="1120" fill="url(#miraigo-admin-squiggle)" />
              <g strokeLinecap="round" fill="none">
                <path
                  d="M70 190 C 196 90, 346 116, 470 200"
                  stroke="#4F83FF"
                  strokeWidth="3"
                  opacity="0.34"
                />
                <path
                  d="M508 286 C 620 236, 742 238, 856 292"
                  stroke="#94A3B8"
                  strokeWidth="3"
                  opacity="0.38"
                />
                <path
                  d="M146 592 C 268 514, 402 540, 526 616"
                  stroke="#64748B"
                  strokeWidth="2.4"
                  opacity="0.22"
                />
                <path
                  d="M422 900 C 564 822, 710 842, 860 922"
                  stroke="#4F83FF"
                  strokeWidth="2.8"
                  opacity="0.29"
                />
              </g>
            </svg>
            <div className="relative h-full" />
          </div>
        </div>
      </Paper>
    </Container>
  );
}
