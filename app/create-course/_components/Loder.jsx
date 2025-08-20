 
import React from 'react'
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import Image from 'next/image'
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"

function Loder({loading}) {
  return (
     <AlertDialog open={loading}>
          <AlertDialogContent>
            <AlertDialogHeader>
              {/* ✅ Accessibility only, hidden visually */}
              <VisuallyHidden>
                <AlertDialogTitle>Loading</AlertDialogTitle>
              </VisuallyHidden>
    
              {/* ✅ Use asChild to avoid <p> wrapper */}
              <AlertDialogDescription asChild>
                <div className="flex flex-col items-center py-10 font-medium">
                  <Image 
                    src="/loder.gif"
                    alt="Loading animation"
                    height={100}
                    width={100}
                  />
                  <h2 className="mt-4 text-center">
                    Please Wait...
                  </h2>
                </div>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter />
          </AlertDialogContent>
        </AlertDialog>
      
  )
}

export default Loder