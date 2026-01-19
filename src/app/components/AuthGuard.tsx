import { useState, useEffect } from "react";
import { Card } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Lock, Eye, EyeOff, Fingerprint } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/app/components/ui/dialog";

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasPin, setHasPin] = useState(false);
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState("");
  const [isSettingUp, setIsSettingUp] = useState(false);

  useEffect(() => {
    const savedPin = localStorage.getItem("expense-tracker-pin");
    setHasPin(!!savedPin);
  }, []);

  const handleSetupPin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (pin.length < 4) {
      setError("PIN must be at least 4 digits");
      return;
    }

    if (pin !== confirmPin) {
      setError("PINs do not match");
      return;
    }

    localStorage.setItem("expense-tracker-pin", pin);
    setHasPin(true);
    setIsAuthenticated(true);
    setPin("");
    setConfirmPin("");
    setIsSettingUp(false);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const savedPin = localStorage.getItem("expense-tracker-pin");
    
    if (pin === savedPin) {
      setIsAuthenticated(true);
      setPin("");
    } else {
      setError("Incorrect PIN");
      setPin("");
    }
  };

  const handleResetPin = () => {
    const confirmed = window.confirm("Are you sure you want to reset your PIN? This will clear all app data.");
    if (confirmed) {
      localStorage.clear();
      window.location.reload();
    }
  };

  if (isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Expense Tracker</h1>
          <p className="text-muted-foreground">
            {hasPin ? "Enter your PIN to continue" : "Set up a PIN to secure your data"}
          </p>
        </div>

        {!hasPin ? (
          <form onSubmit={handleSetupPin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pin">Create PIN</Label>
              <div className="relative">
                <Input
                  id="pin"
                  type={showPin ? "text" : "password"}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={6}
                  placeholder="Enter 4-6 digit PIN"
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPin">Confirm PIN</Label>
              <Input
                id="confirmPin"
                type={showPin ? "text" : "password"}
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={6}
                placeholder="Re-enter PIN"
                value={confirmPin}
                onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ""))}
                required
              />
            </div>

            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}

            <Button type="submit" className="w-full">
              Set Up PIN
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              Your PIN is stored locally and secures access to your financial data
            </p>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="loginPin">Enter PIN</Label>
              <div className="relative">
                <Input
                  id="loginPin"
                  type={showPin ? "text" : "password"}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={6}
                  placeholder="Enter your PIN"
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                  autoFocus
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}

            <Button type="submit" className="w-full gap-2">
              <Fingerprint className="w-4 h-4" />
              Unlock
            </Button>

            <Button 
              type="button" 
              variant="ghost" 
              className="w-full text-xs" 
              onClick={handleResetPin}
            >
              Forgot PIN? Reset App
            </Button>
          </form>
        )}
      </Card>
    </div>
  );
}
