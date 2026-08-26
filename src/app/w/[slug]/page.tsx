import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { getPublicWeddingBySlug } from "@/services/weddings"
import { WeddingSite } from "@/components/wedding/wedding-site"
import { coupleDisplayName } from "@/lib/format"
import { getAppUrl, hasSupabaseEnv } from "@/constants/site"

export const dynamic = "force-dynamic"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  if (!hasSupabaseEnv()) {
    return { title: "Casamento" }
  }

  const supabase = await createClient()
  const wedding = await getPublicWeddingBySlug(supabase, slug)

  if (!wedding) {
    return { title: "Casamento não encontrado" }
  }

  const title = `${coupleDisplayName(wedding.partner_one_name, wedding.partner_two_name)} | Nosso Casamento`
  const description =
    wedding.description ||
    `Site do casamento de ${coupleDisplayName(wedding.partner_one_name, wedding.partner_two_name)}.`
  const url = `${getAppUrl()}/w/${wedding.slug}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: wedding.cover_image ? [{ url: wedding.cover_image }] : undefined,
    },
  }
}

export default async function PublicWeddingPage({ params }: PageProps) {
  const { slug } = await params
  if (!hasSupabaseEnv()) {
    notFound()
  }

  const supabase = await createClient()
  const wedding = await getPublicWeddingBySlug(supabase, slug)

  if (!wedding) {
    notFound()
  }

  return <WeddingSite wedding={wedding} />
}
