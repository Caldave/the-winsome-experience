import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, FileSpreadsheet, Settings } from "lucide-react"

export function GoogleFormSetupInstructions() {
  return (
    <Card className="max-w-4xl mx-auto mb-8 border-2 border-blue-200 bg-blue-50/50">
      <CardHeader>
        <CardTitle className="text-xl text-blue-800 flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Complete Your Google Form Setup
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-blue-700 font-medium">
              <span className="bg-blue-100 rounded-full w-6 h-6 flex items-center justify-center text-sm">1</span>
              Create Google Form
            </div>
            <p className="text-sm text-blue-600">
              Sign in to forms.google.com with edokauchenna05@gmail.com and create "The Winsome Experience - Booking
              Form"
            </p>
            <Button size="sm" variant="outline" className="w-full bg-transparent" asChild>
              <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Open Google Forms
              </a>
            </Button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-blue-700 font-medium">
              <span className="bg-blue-100 rounded-full w-6 h-6 flex items-center justify-center text-sm">2</span>
              Link to Sheets
            </div>
            <p className="text-sm text-blue-600">
              In form Responses tab, create spreadsheet named "Website Form Responses"
            </p>
            <Button size="sm" variant="outline" className="w-full bg-transparent" asChild>
              <a href="https://sheets.google.com" target="_blank" rel="noopener noreferrer">
                <FileSpreadsheet className="w-4 h-4 mr-2" />
                Open Google Sheets
              </a>
            </Button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-blue-700 font-medium">
              <span className="bg-blue-100 rounded-full w-6 h-6 flex items-center justify-center text-sm">3</span>
              Update Code
            </div>
            <p className="text-sm text-blue-600">
              Get form URL and field IDs, then update the booking page code with your actual form details
            </p>
          </div>
        </div>

        <div className="bg-blue-100 p-4 rounded-lg">
          <h4 className="font-medium text-blue-800 mb-2">Form Fields to Add:</h4>
          <div className="grid sm:grid-cols-2 gap-2 text-sm text-blue-700">
            <div>• Full Name (Short answer)</div>
            <div>• Email Address (Short answer)</div>
            <div>• Phone Number (Short answer)</div>
            <div>• Event Type (Multiple choice)</div>
            <div>• Event Date (Date)</div>
            <div>• Guest Count (Multiple choice)</div>
            <div>• Budget Range (Multiple choice)</div>
            <div>• Venue Preference (Short answer)</div>
            <div>• Vendor Requirements (Multiple choice)</div>
            <div>• Needed Vendors (Checkboxes)</div>
            <div>• Other Vendors (Short answer)</div>
            <div>• Event Description (Paragraph)</div>
            <div>• Additional Requests (Paragraph)</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
