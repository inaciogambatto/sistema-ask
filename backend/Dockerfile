# syntax=docker/dockerfile:1
FROM golang:1.22-alpine AS builder
WORKDIR /app
COPY go.mod ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -o /out/api ./cmd/api

FROM gcr.io/distroless/base-debian12
WORKDIR /srv
COPY --from=builder /out/api /srv/api
EXPOSE 3000
ENV PORT=3000
USER nonroot:nonroot
ENTRYPOINT ["/srv/api"]
