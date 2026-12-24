import QRCode from 'qrcode'
import { useEffect, useState } from 'react'

export function Qr({ url }: { url: string }) {
  const [img, setImg] = useState<{ url: string; src: string } | null>(null)
  useEffect(() => {
    let vivo = true
    QRCode.toDataURL(url, { width: 560, margin: 3, errorCorrectionLevel: 'M' }).then(
      (src) => vivo && setImg({ url, src }),
    )
    return () => {
      vivo = false
    }
  }, [url])
  // nunca mostra o QR da carta anterior enquanto o novo é gerado
  return img?.url === url ? (
    <img className="qr" src={img.src} alt="QR code da carta" data-url={url} />
  ) : (
    <div className="qr" />
  )
}
