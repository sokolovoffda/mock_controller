import type { LayoutSnapshot } from '@/shared/layout-contract'

const LAYOUT_HTTP_URL = 'http://127.0.0.1:8765/layout'

export const pushLayoutToServer = async (snapshot: LayoutSnapshot): Promise<boolean> => {
  try {
    const response = await fetch(LAYOUT_HTTP_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(snapshot),
    })
    return response.ok
  } catch {
    // Server may be down while only UI is running — not fatal for layout UI.
    return false
  }
}
