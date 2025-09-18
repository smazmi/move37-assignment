FROM oven/bun:latest

# Set the working directory
WORKDIR /usr/src/app

# Copy package.json and bun.lockb
COPY package.json bun.lockb ./

# Install dependencies using Bun
RUN bun install

# Copy the rest of the application code
COPY . .

# Build the TypeScript code
RUN bun run build

# Expose the application port
EXPOSE 3000

# Command to run the application
CMD ["bun", "run", "start"]