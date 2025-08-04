"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  DollarSign,
  FileText,
  Hash,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Eye,
  Edit,
  Send,
} from "lucide-react"

interface FormData {
  tanggal: string
  sumberDana: string
  akun: string
  deskripsi: string
  nilai: string
  noIki: string
}

export default function FormLaporan() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    tanggal: "",
    sumberDana: "",
    akun: "",
    deskripsi: "",
    nilai: "",
    noIki: "",
  })

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep === 1 && formData.tanggal && formData.sumberDana) {
      setCurrentStep(2)
    } else if (currentStep === 2 && formData.akun && formData.deskripsi && formData.nilai && formData.noIki) {
      setCurrentStep(3)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    setIsSubmitted(true)
    alert("Laporan berhasil dikirim!")
    console.log("Data Form:", formData)
  }

  const formatCurrency = (value: string) => {
    if (!value) return "Rp 0"
    const number = Number.parseInt(value)
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number)
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date)
  }

  const getSumberDanaLabel = (value: string) => {
    const labels: { [key: string]: string } = {
      apbn: "APBN",
      apbd: "APBD",
      hibah: "Hibah",
      swasta: "Swasta",
      lainnya: "Lainnya",
    }
    return labels[value] || value
  }

  const getAkunLabel = (value: string) => {
    const labels: { [key: string]: string } = {
      operasional: "Operasional",
      investasi: "Investasi",
      pemeliharaan: "Pemeliharaan",
      pengembangan: "Pengembangan",
      administrasi: "Administrasi",
    }
    return labels[value] || value
  }

  const isStep1Valid = formData.tanggal && formData.sumberDana
  const isStep2Valid = formData.akun && formData.deskripsi && formData.nilai && formData.noIki

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return "Data Dasar"
      case 2:
        return "Detail Laporan"
      case 3:
        return "Review Laporan"
      default:
        return ""
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* Animated Background with Black Gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-emerald-900 to-cyan-900">
          <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-emerald-500/20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-white/10 to-black/20 rounded-full animate-bounce"
            style={{ animationDelay: "0s", animationDuration: "3s" }}
          />
          <div
            className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-yellow-300/20 to-black/30 rounded-full animate-bounce"
            style={{ animationDelay: "1s", animationDuration: "4s" }}
          />
          <div
            className="absolute bottom-32 left-1/4 w-20 h-20 bg-gradient-to-br from-pink-300/20 to-black/40 rounded-full animate-bounce"
            style={{ animationDelay: "2s", animationDuration: "5s" }}
          />
          <div
            className="absolute bottom-20 right-1/3 w-28 h-28 bg-gradient-to-br from-purple-300/20 to-black/30 rounded-full animate-bounce"
            style={{ animationDelay: "0.5s", animationDuration: "3.5s" }}
          />
        </div>

        <div className="relative z-10 p-4 flex items-center justify-center min-h-screen">
          <Card className="max-w-md w-full shadow-2xl border-0 backdrop-blur-sm bg-gradient-to-br from-white/90 to-gray-100/80 transform hover:scale-105 transition-all duration-500">
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-emerald-400 via-black to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                <CheckCircle className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 via-black to-cyan-600 bg-clip-text text-transparent mb-3">
                Laporan Terkirim!
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Laporan Anda telah berhasil dikirim dan akan diproses segera.
              </p>
              <Button
                onClick={() => {
                  setIsSubmitted(false)
                  setCurrentStep(1)
                  setFormData({
                    tanggal: "",
                    sumberDana: "",
                    akun: "",
                    deskripsi: "",
                    nilai: "",
                    noIki: "",
                  })
                }}
                className="w-full bg-gradient-to-r from-emerald-500 via-black to-cyan-500 hover:from-emerald-600 hover:via-gray-900 hover:to-cyan-600 transform hover:scale-105 transition-all duration-300 shadow-lg text-white"
              >
                Buat Laporan Baru
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dynamic Animated Background with Black Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-violet-900 to-purple-900">
        <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 via-black/30 to-cyan-500/20" />
        <div className="absolute inset-0 bg-gradient-to-bl from-black/40 via-transparent to-blue-800/30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.3),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,119,198,0.3),transparent_50%)]" />
      </div>

      {/* Floating 3D Elements with Black Gradients */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large floating shapes */}
        <div
          className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-r from-pink-400/30 via-black/20 to-purple-400/30 rounded-3xl transform rotate-45 animate-spin"
          style={{ animationDuration: "20s" }}
        />
        <div
          className="absolute top-1/3 right-10 w-32 h-32 bg-gradient-to-r from-cyan-400/30 via-black/40 to-blue-400/30 rounded-2xl transform -rotate-12 animate-pulse"
          style={{ animationDuration: "4s" }}
        />
        <div
          className="absolute bottom-1/4 left-10 w-28 h-28 bg-gradient-to-r from-yellow-400/30 via-black/30 to-orange-400/30 rounded-full animate-bounce"
          style={{ animationDelay: "1s", animationDuration: "6s" }}
        />

        {/* Small floating particles with black accents */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-4 h-4 bg-gradient-to-br from-white/20 to-black/40 rounded-full animate-ping`}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 p-4">
        <div className="max-w-2xl mx-auto">
          {/* Header with enhanced styling */}
          <div className="text-center mb-8 transform hover:scale-105 transition-all duration-300">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-cyan-100 to-purple-100 bg-clip-text text-transparent mb-3 drop-shadow-2xl">
              Form Laporan
            </h1>
            <p className="text-cyan-100 text-lg drop-shadow-lg">Silakan lengkapi data laporan Anda</p>
          </div>

          {/* Enhanced Progress Bar with Black Gradient */}
          <div className="mb-8 backdrop-blur-sm bg-gradient-to-r from-black/20 via-white/10 to-black/20 p-4 rounded-2xl border border-white/20">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-medium text-white">Langkah {currentStep} dari 3</span>
              <span className="text-sm text-cyan-100">{getStepTitle()}</span>
            </div>
            <Progress value={(currentStep / 3) * 100} className="h-3 bg-black/30" />
          </div>

          <Card className="shadow-2xl border-0 backdrop-blur-md bg-gradient-to-br from-white/95 via-gray-50/90 to-white/95 transform hover:scale-[1.02] transition-all duration-500">
            <CardHeader className="bg-gradient-to-r from-black via-indigo-900 to-purple-900 text-white rounded-t-xl relative overflow-hidden">
              {/* Header background pattern with black */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-white/5 to-black/30" />
              <div className="relative z-10">
                <CardTitle className="flex items-center gap-3 text-xl">
                  {currentStep === 1 ? (
                    <>
                      <div className="p-2 bg-gradient-to-br from-white/20 to-black/20 rounded-lg">
                        <Calendar className="h-6 w-6" />
                      </div>
                      Data Dasar Laporan
                    </>
                  ) : currentStep === 2 ? (
                    <>
                      <div className="p-2 bg-gradient-to-br from-white/20 to-black/20 rounded-lg">
                        <FileText className="h-6 w-6" />
                      </div>
                      Detail Laporan
                    </>
                  ) : (
                    <>
                      <div className="p-2 bg-gradient-to-br from-white/20 to-black/20 rounded-lg">
                        <Eye className="h-6 w-6" />
                      </div>
                      Review Laporan
                    </>
                  )}
                </CardTitle>
                <CardDescription className="text-indigo-100 mt-2">
                  {currentStep === 1
                    ? "Masukkan tanggal dan sumber dana laporan"
                    : currentStep === 2
                      ? "Lengkapi informasi detail laporan Anda"
                      : "Periksa kembali data laporan sebelum mengirim"}
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="p-8 bg-gradient-to-br from-white via-gray-50 to-white">
              {currentStep === 1 ? (
                <div className="space-y-8">
                  {/* Tanggal */}
                  <div className="space-y-3 transform hover:scale-105 transition-all duration-300">
                    <Label htmlFor="tanggal" className="text-sm font-semibold flex items-center gap-3 text-gray-700">
                      <div className="p-2 bg-gradient-to-br from-blue-100 to-black/10 rounded-lg">
                        <Calendar className="h-4 w-4 text-blue-600" />
                      </div>
                      Tanggal Laporan
                    </Label>
                    <Input
                      id="tanggal"
                      type="date"
                      value={formData.tanggal}
                      onChange={(e) => updateFormData("tanggal", e.target.value)}
                      className="w-full border-2 border-gray-200 focus:border-blue-500 rounded-xl p-3 transition-all duration-300 bg-gradient-to-r from-white to-gray-50"
                      required
                    />
                  </div>

                  {/* Sumber Dana */}
                  <div className="space-y-3 transform hover:scale-105 transition-all duration-300">
                    <Label htmlFor="sumberDana" className="text-sm font-semibold flex items-center gap-3 text-gray-700">
                      <div className="p-2 bg-gradient-to-br from-green-100 to-black/10 rounded-lg">
                        <DollarSign className="h-4 w-4 text-green-600" />
                      </div>
                      Sumber Dana
                    </Label>
                    <Select value={formData.sumberDana} onValueChange={(value) => updateFormData("sumberDana", value)}>
                      <SelectTrigger className="border-2 border-gray-200 focus:border-green-500 rounded-xl p-3 transition-all duration-300 bg-gradient-to-r from-white to-gray-50">
                        <SelectValue placeholder="Pilih sumber dana" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="KasBesar">KAS BESAR</SelectItem>
                        <SelectItem value="KasKecil">KAS KECIL</SelectItem>
                        <SelectItem value="pilihan3">pilihan3</SelectItem>
                        <SelectItem value="pilihan4">pilihan4</SelectItem>
                        <SelectItem value="pilihan5">pilihan5</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ) : currentStep === 2 ? (
                <div className="space-y-8">
                  {/* Summary Card with Black Gradient */}
                  <div className="bg-gradient-to-r from-blue-50 via-gray-100 to-purple-50 p-6 rounded-2xl border-2 border-blue-100 transform hover:scale-105 transition-all duration-300 shadow-lg">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-black rounded-full animate-pulse" />
                      Ringkasan Data Sebelumnya
                    </h3>
                    <div className="text-sm text-gray-700 space-y-2">
                      <p className="flex items-center gap-2">
                        <strong>Tanggal:</strong>
                        <Badge className="bg-gradient-to-r from-blue-500 to-black text-white">
                          {formatDate(formData.tanggal)}
                        </Badge>
                      </p>
                      <p className="flex items-center gap-2">
                        <strong>Sumber Dana:</strong>
                        <Badge className="bg-gradient-to-r from-green-500 to-black text-white">
                          {getSumberDanaLabel(formData.sumberDana)}
                        </Badge>
                      </p>
                    </div>
                  </div>

                  {/* Akun */}
                  <div className="space-y-3 transform hover:scale-105 transition-all duration-300">
                    <Label htmlFor="akun" className="text-sm font-semibold flex items-center gap-3 text-gray-700">
                      <div className="p-2 bg-gradient-to-br from-purple-100 to-black/10 rounded-lg">
                        <FileText className="h-4 w-4 text-purple-600" />
                      </div>
                      Akun
                    </Label>
                    <Select value={formData.akun} onValueChange={(value) => updateFormData("akun", value)}>
                      <SelectTrigger className="border-2 border-gray-200 focus:border-purple-500 rounded-xl p-3 transition-all duration-300 bg-gradient-to-r from-white to-gray-50">
                        <SelectValue placeholder="Pilih kategori akun" />
                      </SelectTrigger>
                      <SelectContent>
                      <SelectItem value="pilihan1">pilihan1</SelectItem>
                      <SelectItem value="pilihan1">pilihan1</SelectItem>
                      <SelectItem value="pilihan1">pilihan1</SelectItem>
                      <SelectItem value="pilihan1">pilihan1</SelectItem>
                      <SelectItem value="pilihan1">pilihan1</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Deskripsi */}
                  <div className="space-y-3 transform hover:scale-105 transition-all duration-300">
                    <Label htmlFor="deskripsi" className="text-sm font-semibold text-gray-700">
                      Deskripsi
                    </Label>
                    <Textarea
                      id="deskripsi"
                      placeholder="Masukkan deskripsi detail laporan..."
                      value={formData.deskripsi}
                      onChange={(e) => updateFormData("deskripsi", e.target.value)}
                      className="min-h-[120px] border-2 border-gray-200 focus:border-indigo-500 rounded-xl p-4 transition-all duration-300 bg-gradient-to-br from-white to-gray-50"
                      required
                    />
                  </div>

                  {/* Nilai */}
                  <div className="space-y-3 transform hover:scale-105 transition-all duration-300">
                    <Label htmlFor="nilai" className="text-sm font-semibold flex items-center gap-3 text-gray-700">
                      <div className="p-2 bg-gradient-to-br from-green-100 to-black/10 rounded-lg">
                        <DollarSign className="h-4 w-4 text-green-600" />
                      </div>
                      Nilai (Rupiah)
                    </Label>
                    <Input
                      id="nilai"
                      type="number"
                      placeholder="0"
                      value={formData.nilai}
                      onChange={(e) => updateFormData("nilai", e.target.value)}
                      className="w-full border-2 border-gray-200 focus:border-green-500 rounded-xl p-3 transition-all duration-300 bg-gradient-to-r from-white to-gray-50"
                      required
                    />
                  </div>

                  {/* No IKI */}
                  <div className="space-y-3 transform hover:scale-105 transition-all duration-300">
                    <Label htmlFor="noIki" className="text-sm font-semibold flex items-center gap-3 text-gray-700">
                      <div className="p-2 bg-gradient-to-br from-orange-100 to-black/10 rounded-lg">
                        <Hash className="h-4 w-4 text-orange-600" />
                      </div>
                      No. IKI
                    </Label>
                    <Input
                      id="noIki"
                      type="text"
                      placeholder="Masukkan nomor IKI"
                      value={formData.noIki}
                      onChange={(e) => updateFormData("noIki", e.target.value)}
                      className="w-full border-2 border-gray-200 focus:border-orange-500 rounded-xl p-3 transition-all duration-300 bg-gradient-to-r from-white to-gray-50"
                      required
                    />
                  </div>
                </div>
              ) : (
                /* Review Page */
                <div className="space-y-8">
                  <div className="bg-gradient-to-r from-indigo-50 via-gray-100 to-purple-50 p-6 rounded-2xl border-2 border-indigo-200 transform hover:scale-105 transition-all duration-300 shadow-lg">
                    <h3 className="font-bold text-indigo-900 mb-3 flex items-center gap-3 text-lg">
                      <div className="p-2 bg-gradient-to-br from-indigo-100 to-black/10 rounded-lg">
                        <Eye className="h-5 w-5 text-indigo-600" />
                      </div>
                      Review Data Laporan
                    </h3>
                    <p className="text-indigo-700">Pastikan semua data sudah benar sebelum mengirim laporan.</p>
                  </div>

                  {/* Data Dasar Section with Black Gradient */}
                  <div className="space-y-6 bg-gradient-to-r from-blue-50 via-gray-100 to-cyan-50 p-6 rounded-2xl border border-blue-200 shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-br from-blue-100 to-black/10 rounded-lg">
                        <Calendar className="h-5 w-5 text-blue-600" />
                      </div>
                      <h4 className="font-bold text-gray-900 text-lg">Data Dasar</h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-12">
                      <div className="space-y-2">
                        <Label className="text-sm text-gray-600 font-medium">Tanggal Laporan</Label>
                        <p className="font-semibold text-gray-900">{formatDate(formData.tanggal)}</p>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm text-gray-600 font-medium">Sumber Dana</Label>
                        <Badge className="bg-gradient-to-r from-green-500 via-black to-emerald-500 text-white px-3 py-1">
                          {getSumberDanaLabel(formData.sumberDana)}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  {/* Detail Laporan Section with Black Gradient */}
                  <div className="space-y-6 bg-gradient-to-r from-purple-50 via-gray-100 to-pink-50 p-6 rounded-2xl border border-purple-200 shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-br from-purple-100 to-black/10 rounded-lg">
                        <FileText className="h-5 w-5 text-purple-600" />
                      </div>
                      <h4 className="font-bold text-gray-900 text-lg">Detail Laporan</h4>
                    </div>

                    <div className="space-y-6 pl-12">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label className="text-sm text-gray-600 font-medium">Kategori Akun</Label>
                          <Badge className="bg-gradient-to-r from-purple-500 via-black to-indigo-500 text-white px-3 py-1">
                            {getAkunLabel(formData.akun)}
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm text-gray-600 font-medium">No. IKI</Label>
                          <p className="font-bold font-mono text-gray-900 bg-gradient-to-r from-gray-100 to-gray-200 px-3 py-2 rounded-lg border">
                            {formData.noIki}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm text-gray-600 font-medium">Deskripsi</Label>
                        <div className="bg-gradient-to-br from-white to-gray-100 p-4 rounded-xl border-2 border-gray-100 shadow-sm">
                          <p className="text-sm leading-relaxed text-gray-800">{formData.deskripsi}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm text-gray-600 font-medium">Nilai</Label>
                        <p className="text-3xl font-bold bg-gradient-to-r from-green-600 via-black to-emerald-600 bg-clip-text text-transparent">
                          {formatCurrency(formData.nilai)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>

            {/* Enhanced Navigation Buttons with Black Gradients */}
            <div className="flex justify-between items-center p-8 bg-gradient-to-r from-gray-50 via-gray-100 to-gray-50 rounded-b-xl">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="flex items-center gap-2 bg-gradient-to-r from-white to-gray-100 border-2 border-gray-300 hover:border-gray-400 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:transform-none"
              >
                <ChevronLeft className="h-4 w-4" />
                Sebelumnya
              </Button>

              {currentStep === 1 ? (
                <Button
                  onClick={nextStep}
                  disabled={!isStep1Valid}
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-600 via-black to-purple-600 hover:from-blue-700 hover:via-gray-900 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:transform-none text-white"
                >
                  Selanjutnya
                  <ChevronRight className="h-4 w-4" />
                </Button>
              ) : currentStep === 2 ? (
                <Button
                  onClick={nextStep}
                  disabled={!isStep2Valid}
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-600 via-black to-pink-600 hover:from-purple-700 hover:via-gray-900 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:transform-none text-white"
                >
                  Review Laporan
                  <Eye className="h-4 w-4" />
                </Button>
              ) : (
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(2)}
                    className="flex items-center gap-2 bg-gradient-to-r from-white to-gray-100 border-2 border-orange-300 hover:border-orange-400 text-orange-600 hover:text-orange-700 transform hover:scale-105 transition-all duration-300"
                  >
                    <Edit className="h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    className="flex items-center gap-2 bg-gradient-to-r from-green-600 via-black to-emerald-600 hover:from-green-700 hover:via-gray-900 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg text-white"
                  >
                    <Send className="h-4 w-4" />
                    Kirim Laporan
                  </Button>
                </div>
              )}
            </div>
          </Card>

          {/* Enhanced Footer */}
          <div className="text-center mt-8 text-cyan-100 drop-shadow-lg">
            <p>© 2024 Form Laporan - Sistem Pelaporan Terintegrasi</p>
          </div>
        </div>
      </div>
    </div>
  )
}
