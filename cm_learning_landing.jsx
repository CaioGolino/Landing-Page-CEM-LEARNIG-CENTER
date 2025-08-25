import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Instagram } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center text-center p-6">
      {/* Header */}
      <motion.h1 
        initial={{ opacity: 0, y: -30 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-blue-700 mt-10"
      >
        🌍✈️ C&M Learning Center
      </motion.h1>

      <p className="text-lg md:text-xl text-gray-700 mt-4 max-w-2xl">
        Tornando seus sonhos internacionais realidade!
      </p>

      {/* Services */}
      <div className="grid md:grid-cols-2 gap-6 mt-12 max-w-4xl">
        {[
          "Emissão de passagens aéreas com as melhores condições.",
          "Processo de visto americano, com suporte personalizado.",
          "Intercâmbios culturais e estudantis para novas experiências.",
          "Programas Estude & Trabalhe no exterior.",
          "Mentoria em processos de aplicação para universidades no exterior."
        ].map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
          >
            <Card className="shadow-md rounded-2xl">
              <CardContent className="p-6 text-gray-800 font-medium">
                ✅ {service}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 1.5 }}
        className="mt-12 max-w-2xl"
      >
        <p className="text-lg text-gray-700">
          Com a <span className="font-semibold text-blue-700">C&M Learning Center</span>, você tem o suporte necessário para viajar com segurança e tranquilidade, seja qual for o seu destino ou objetivo.
        </p>
        <p className="text-xl font-semibold text-blue-800 mt-4">
          🌟 Confie em quem entende de sonhos internacionais!
        </p>
      </motion.div>

      {/* Contact */}
      <div className="mt-12 flex flex-col items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">📲 Entre em contato</h2>
        <div className="flex flex-col md:flex-row gap-4">
          <Button variant="outline" asChild>
            <a href="https://instagram.com/cemlearningcenter" target="_blank" rel="noopener noreferrer">
              <Instagram className="mr-2 h-5 w-5" /> @cemlearningcenter
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href="mailto:cemlearningcenter@gmail.com">
              <Mail className="mr-2 h-5 w-5" /> cemlearningcenter@gmail.com
            </a>
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-sm text-gray-500">
        © {new Date().getFullYear()} C&M Learning Center. Todos os direitos reservados.
      </footer>
    </div>
  );
}
