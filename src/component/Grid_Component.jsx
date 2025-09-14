import React from 'react'
import { cn } from '../utils/utils'

const MainSkeleton = () => {
    const chat = [
        { role: 'user', content: 'Hello, how are you?' },
        { role: 'assistant', content: 'I am fine, thank you!' },
        { role: 'user', content: 'What can you do?' },
        { role: 'assistant', content: 'I can help you with various tasks.' }
    ]
    const UserMessage = ({ text }) => {
        return (
            <div className=' flex justify-end '>
                <div className='flex items-center p-2 gap-2 bg-emerald-500 rounded-tr-full rounded-tl-full rounded-bl-full rounded-br-lg'>
                    <p className='text-sm text-white'>
                        {text}
                    </p>
                    <div className='size-4 bg-gradient-to-r from-red-500 to bg-red-500' /></div>

            </div>
            )
    }
    const AIMessage = ({ text }) => {
        return (
            <div className=' flex justify-start '>
        <div className='p-2 flex justify-start items-start gap-2 bg-blue-500 rounded-tr-full rounded-tl-full rounded-br-full rounded-bl-2xl'>
            <div className='size-4 bg-gradient-to-r from-blue-300 to bg-yellow-300' />
            <p className='text-sm text-white'>
                {text}
            </p>
            </div>
        </div>)
    }
    return (<div className='h-full w-full bg-gray-200 p-4'>
        {chat.map((message, index) => {
            if (message.role === 'user') {
                return <UserMessage key={index} text={message.content} />
            } else {
                return <AIMessage key={index} text={message.content} />
            }
        })}
    </div>)
}

const Grid_Component = () => {
    return (
        <div className="max-w-5xl mx-auto border-x border-neutral-200 bg-gray-100 min-h-screen py-20">
            <div className="grid md:grid-cols-2 gap-y-2 md:gap-0 divide-x divide-y divide-neutral-200">
                <Card className="col-span-1">
                    <CardHeader>
                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 12.4999V3.83325" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M10 9.16667C9.4232 8.99806 8.91656 8.64708 8.556 8.16633C8.19544 7.68558 8.00036 7.10094 8 6.5C7.99964 7.10094 7.80456 7.68558 7.444 8.16633C7.08344 8.64708 6.5768 8.99806 6 9.16667" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M11.732 4.83334C11.8854 4.56767 11.9756 4.27026 11.9957 3.96414C12.0158 3.65801 11.9652 3.35137 11.8478 3.06794C11.7304 2.7845 11.5494 2.53187 11.3187 2.32959C11.0881 2.12731 10.814 1.9808 10.5176 1.9014C10.2213 1.822 9.91069 1.81183 9.6098 1.87168C9.30891 1.93154 9.02583 2.05981 8.78244 2.24657C8.53906 2.43333 8.3419 2.67358 8.20623 2.94873C8.07055 3.22388 7.99999 3.52656 8 3.83334C8.00001 3.52656 7.92945 3.22388 7.79377 2.94873C7.6581 2.67358 7.46094 2.43333 7.21756 2.24657C6.97417 2.05981 6.69109 1.93154 6.3902 1.87168C6.08931 1.81183 5.77868 1.822 5.48236 1.9014C5.18603 1.9808 4.91193 2.12731 4.68129 2.32959C4.45064 2.53187 4.26961 2.7845 4.15222 3.06794C4.03483 3.35137 3.98421 3.65801 4.00429 3.96414C4.02436 4.27026 4.11459 4.56767 4.268 4.83334" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M11.998 3.91675C12.3899 4.01751 12.7537 4.20611 13.0619 4.46829C13.3701 4.73046 13.6146 5.05933 13.7768 5.42998C13.9391 5.80063 14.0149 6.20334 13.9985 6.60762C13.982 7.0119 13.8738 7.40714 13.682 7.76342" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 12.4999C12.587 12.4999 13.1576 12.3062 13.6233 11.9488C14.089 11.5915 14.4238 11.0905 14.5757 10.5235C14.7276 9.95645 14.6882 9.35516 14.4636 8.81284C14.239 8.27051 13.8417 7.81745 13.3333 7.52393" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M13.3114 12.1553C13.3581 12.5168 13.3303 12.884 13.2295 13.2343C13.1287 13.5846 12.9572 13.9105 12.7256 14.1919C12.4939 14.4733 12.207 14.7043 11.8826 14.8704C11.5582 15.0366 11.2032 15.1346 10.8394 15.1582C10.4757 15.1818 10.111 15.1306 9.76782 15.0077C9.42466 14.8848 9.11033 14.6929 8.84424 14.4438C8.57815 14.1947 8.36596 13.8937 8.22077 13.5593C8.07558 13.225 8.00047 12.8644 8.00008 12.4999C7.99969 12.8644 7.92458 13.225 7.77939 13.5593C7.6342 13.8937 7.42201 14.1947 7.15592 14.4438C6.88983 14.6929 6.5755 14.8848 6.23234 15.0077C5.88917 15.1306 5.52446 15.1818 5.16073 15.1582C4.797 15.1346 4.44197 15.0366 4.11756 14.8704C3.79315 14.7043 3.50626 14.4733 3.2746 14.1919C3.04294 13.9105 2.87144 13.5846 2.77067 13.2343C2.66991 12.884 2.64202 12.5168 2.68875 12.1553" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M4.00005 12.4999C3.41304 12.4999 2.84245 12.3062 2.37676 11.9488C1.91106 11.5915 1.57629 11.0905 1.42436 10.5235C1.27243 9.95645 1.31184 9.35516 1.53646 8.81284C1.76108 8.27051 2.15837 7.81745 2.66671 7.52393" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M4.00187 3.91675C3.61001 4.01751 3.24621 4.20611 2.93803 4.46829C2.62985 4.73046 2.38536 5.05933 2.2231 5.42998C2.06084 5.80063 1.98504 6.20334 2.00146 6.60762C2.01788 7.0119 2.12608 7.40714 2.31787 7.76342" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                        <CardTitle>LLM Model Selector</CardTitle>
                    </CardHeader>
                    <CardDescription>
                        This is a description of the card. It provides additional information about the content of the card.
                    </CardDescription>
                    <CardSkeleton>
                        <div className="h-full w-full"></div>
                    </CardSkeleton>
                </Card>

                <Card className="col-span-1">
                    <CardHeader>
                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 12.4999V3.83325" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M10 9.16667C9.4232 8.99806 8.91656 8.64708 8.556 8.16633C8.19544 7.68558 8.00036 7.10094 8 6.5C7.99964 7.10094 7.80456 7.68558 7.444 8.16633C7.08344 8.64708 6.5768 8.99806 6 9.16667" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M11.732 4.83334C11.8854 4.56767 11.9756 4.27026 11.9957 3.96414C12.0158 3.65801 11.9652 3.35137 11.8478 3.06794C11.7304 2.7845 11.5494 2.53187 11.3187 2.32959C11.0881 2.12731 10.814 1.9808 10.5176 1.9014C10.2213 1.822 9.91069 1.81183 9.6098 1.87168C9.30891 1.93154 9.02583 2.05981 8.78244 2.24657C8.53906 2.43333 8.3419 2.67358 8.20623 2.94873C8.07055 3.22388 7.99999 3.52656 8 3.83334C8.00001 3.52656 7.92945 3.22388 7.79377 2.94873C7.6581 2.67358 7.46094 2.43333 7.21756 2.24657C6.97417 2.05981 6.69109 1.93154 6.3902 1.87168C6.08931 1.81183 5.77868 1.822 5.48236 1.9014C5.18603 1.9808 4.91193 2.12731 4.68129 2.32959C4.45064 2.53187 4.26961 2.7845 4.15222 3.06794C4.03483 3.35137 3.98421 3.65801 4.00429 3.96414C4.02436 4.27026 4.11459 4.56767 4.268 4.83334" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M11.998 3.91675C12.3899 4.01751 12.7537 4.20611 13.0619 4.46829C13.3701 4.73046 13.6146 5.05933 13.7768 5.42998C13.9391 5.80063 14.0149 6.20334 13.9985 6.60762C13.982 7.0119 13.8738 7.40714 13.682 7.76342" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 12.4999C12.587 12.4999 13.1576 12.3062 13.6233 11.9488C14.089 11.5915 14.4238 11.0905 14.5757 10.5235C14.7276 9.95645 14.6882 9.35516 14.4636 8.81284C14.239 8.27051 13.8417 7.81745 13.3333 7.52393" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M13.3114 12.1553C13.3581 12.5168 13.3303 12.884 13.2295 13.2343C13.1287 13.5846 12.9572 13.9105 12.7256 14.1919C12.4939 14.4733 12.207 14.7043 11.8826 14.8704C11.5582 15.0366 11.2032 15.1346 10.8394 15.1582C10.4757 15.1818 10.111 15.1306 9.76782 15.0077C9.42466 14.8848 9.11033 14.6929 8.84424 14.4438C8.57815 14.1947 8.36596 13.8937 8.22077 13.5593C8.07558 13.225 8.00047 12.8644 8.00008 12.4999C7.99969 12.8644 7.92458 13.225 7.77939 13.5593C7.6342 13.8937 7.42201 14.1947 7.15592 14.4438C6.88983 14.6929 6.5755 14.8848 6.23234 15.0077C5.88917 15.1306 5.52446 15.1818 5.16073 15.1582C4.797 15.1346 4.44197 15.0366 4.11756 14.8704C3.79315 14.7043 3.50626 14.4733 3.2746 14.1919C3.04294 13.9105 2.87144 13.5846 2.77067 13.2343C2.66991 12.884 2.64202 12.5168 2.68875 12.1553" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M4.00005 12.4999C3.41304 12.4999 2.84245 12.3062 2.37676 11.9488C1.91106 11.5915 1.57629 11.0905 1.42436 10.5235C1.27243 9.95645 1.31184 9.35516 1.53646 8.81284C1.76108 8.27051 2.15837 7.81745 2.66671 7.52393" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M4.00187 3.91675C3.61001 4.01751 3.24621 4.20611 2.93803 4.46829C2.62985 4.73046 2.38536 5.05933 2.2231 5.42998C2.06084 5.80063 1.98504 6.20334 2.00146 6.60762C2.01788 7.0119 2.12608 7.40714 2.31787 7.76342" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path></svg>                        <CardTitle>LLM Model Selector</CardTitle>
                    </CardHeader>
                    <CardDescription>
                        This is a description of the card. It provides additional information about the content of the card.
                    </CardDescription>
                    <CardSkeleton>
                        <MainSkeleton />
                    </CardSkeleton>
                </Card>
                <Card className="md:col-span-2">
                    <CardHeader>
                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 12.4999V3.83325" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M10 9.16667C9.4232 8.99806 8.91656 8.64708 8.556 8.16633C8.19544 7.68558 8.00036 7.10094 8 6.5C7.99964 7.10094 7.80456 7.68558 7.444 8.16633C7.08344 8.64708 6.5768 8.99806 6 9.16667" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M11.732 4.83334C11.8854 4.56767 11.9756 4.27026 11.9957 3.96414C12.0158 3.65801 11.9652 3.35137 11.8478 3.06794C11.7304 2.7845 11.5494 2.53187 11.3187 2.32959C11.0881 2.12731 10.814 1.9808 10.5176 1.9014C10.2213 1.822 9.91069 1.81183 9.6098 1.87168C9.30891 1.93154 9.02583 2.05981 8.78244 2.24657C8.53906 2.43333 8.3419 2.67358 8.20623 2.94873C8.07055 3.22388 7.99999 3.52656 8 3.83334C8.00001 3.52656 7.92945 3.22388 7.79377 2.94873C7.6581 2.67358 7.46094 2.43333 7.21756 2.24657C6.97417 2.05981 6.69109 1.93154 6.3902 1.87168C6.08931 1.81183 5.77868 1.822 5.48236 1.9014C5.18603 1.9808 4.91193 2.12731 4.68129 2.32959C4.45064 2.53187 4.26961 2.7845 4.15222 3.06794C4.03483 3.35137 3.98421 3.65801 4.00429 3.96414C4.02436 4.27026 4.11459 4.56767 4.268 4.83334" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M11.998 3.91675C12.3899 4.01751 12.7537 4.20611 13.0619 4.46829C13.3701 4.73046 13.6146 5.05933 13.7768 5.42998C13.9391 5.80063 14.0149 6.20334 13.9985 6.60762C13.982 7.0119 13.8738 7.40714 13.682 7.76342" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 12.4999C12.587 12.4999 13.1576 12.3062 13.6233 11.9488C14.089 11.5915 14.4238 11.0905 14.5757 10.5235C14.7276 9.95645 14.6882 9.35516 14.4636 8.81284C14.239 8.27051 13.8417 7.81745 13.3333 7.52393" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M13.3114 12.1553C13.3581 12.5168 13.3303 12.884 13.2295 13.2343C13.1287 13.5846 12.9572 13.9105 12.7256 14.1919C12.4939 14.4733 12.207 14.7043 11.8826 14.8704C11.5582 15.0366 11.2032 15.1346 10.8394 15.1582C10.4757 15.1818 10.111 15.1306 9.76782 15.0077C9.42466 14.8848 9.11033 14.6929 8.84424 14.4438C8.57815 14.1947 8.36596 13.8937 8.22077 13.5593C8.07558 13.225 8.00047 12.8644 8.00008 12.4999C7.99969 12.8644 7.92458 13.225 7.77939 13.5593C7.6342 13.8937 7.42201 14.1947 7.15592 14.4438C6.88983 14.6929 6.5755 14.8848 6.23234 15.0077C5.88917 15.1306 5.52446 15.1818 5.16073 15.1582C4.797 15.1346 4.44197 15.0366 4.11756 14.8704C3.79315 14.7043 3.50626 14.4733 3.2746 14.1919C3.04294 13.9105 2.87144 13.5846 2.77067 13.2343C2.66991 12.884 2.64202 12.5168 2.68875 12.1553" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M4.00005 12.4999C3.41304 12.4999 2.84245 12.3062 2.37676 11.9488C1.91106 11.5915 1.57629 11.0905 1.42436 10.5235C1.27243 9.95645 1.31184 9.35516 1.53646 8.81284C1.76108 8.27051 2.15837 7.81745 2.66671 7.52393" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path><path d="M4.00187 3.91675C3.61001 4.01751 3.24621 4.20611 2.93803 4.46829C2.62985 4.73046 2.38536 5.05933 2.2231 5.42998C2.06084 5.80063 1.98504 6.20334 2.00146 6.60762C2.01788 7.0119 2.12608 7.40714 2.31787 7.76342" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"></path></svg>                        <CardTitle>LLM Model Selector</CardTitle>
                    </CardHeader>
                    <CardDescription>
                        This is a description of the card. It provides additional information about the content of the card.
                    </CardDescription>
                    <CardSkeleton>
                        <div className="h-full w-full"></div>
                    </CardSkeleton>
                </Card>
            </div>
        </div>
    );
};

export default Grid_Component;

// -------------------- Subcomponents --------------------

const Card = ({ children, className }) => {
    return (
        <div className={cn("bg-white p-4 rounded-lg shadow-lg", className)}>
            {children}
        </div>
    );
};

const CardHeader = ({ children, className }) => {
    return (
        <div className={cn("flex items-center gap-2 mb-4", className)}>
            {children}
        </div>
    );
};

const CardTitle = ({ children, className }) => {
    return (
        <h2 className={cn("text-2xl font-bold", className)}>
            {children}
        </h2>
    );
};

const CardDescription = ({ children, className }) => {
    return (
        <p className={cn("text-base text-neutral-500 mb-4", className)}>
            {children}
        </p>
    );
};

const CardSkeleton = ({ children }) => {
    return (
        <div
            // style={{ backgroundImage:'radial-gradient(black 1px, transparent 1px)', backgroundSize: '10px 10px' }}
            className={cn("w-full h-60 overflow-hidden my-4 rounded-lg bg-gray-50",
                "bg-[radial-gradient(var(--color-neutral-200)_1px,_transparent_1px)]",
                "bg-[length:10px_10px]",
                // "[mask-image:radial-gradient(circle_at_center,white,transparent)]",
                "mask-radial-from-1%"
            )}>
            {/* animate-pulse */}
            {/* <div className="h-full w-full"> */}
            {children}
            {/* </div> */}
        </div>
    );
};