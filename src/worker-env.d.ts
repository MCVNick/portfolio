interface EmailAddress {
  email: string;
  name: string;
}

interface EmailMessageBuilder {
  to?: string | EmailAddress | (string | EmailAddress)[];
  from: string | EmailAddress;
  subject: string;
  html?: string;
  text?: string;
  replyTo?: string | EmailAddress;
}

interface SendEmail {
  send(message: EmailMessageBuilder): Promise<{ messageId: string }>;
}

interface Env {
  ASSETS: Fetcher;
  CONTACT_TO: string;
  CONTACT_FROM: string;
}

interface WorkerEnv extends Env {
  EMAIL?: SendEmail;
}
