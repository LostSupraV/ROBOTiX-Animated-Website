import React from 'react'

const contact_data = [
    {
        title:"Email",
        about:"Drop us a line anytime",
        element:<p class="font-semibold text-foreground"><a href="mailto:robotixclub@nitrr.ac.in" class="underline text-primary">robotixclub@nitrr.ac.in</a></p>,
        svg:<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail h-7 w-7 text-black"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
    },
    {
        title:"Location",
        about:"Visit our innovation hub",
        element: <div><p class="font-semibold text-foreground">IT Department, Room 01</p><p class="text-sm text-muted-foreground">NIT Raipur Main Building</p></div>,
        svg:<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin h-7 w-7 text-black"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
    },
    {
        title:"Meeting Times",
        about:"Join our weekly sessions",
        element:<p class="font-bold text-foreground">Fridays 6:00 PM - 8:00 PM</p>,
        svg:<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar h-7 w-7 text-black"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
    },
]

export default contact_data
